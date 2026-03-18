"use client";

import { embedDashboard } from "@superset-ui/embedded-sdk";
import { iframeResizer } from "iframe-resizer";
import { useCallback, useEffect, useRef, useState } from "react";

import { useGenerateSupersetEmbedToken } from "../queries";

export function useEmbedDashboardHelper({
  dashboardId,
}: {
  dashboardId: string;
}) {
  const [isEmbedding, setIsEmbedding] = useState(false);
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [isDashboardReady, setIsDashboardReady] = useState(false);
  const [embedError, setEmbedError] = useState<string | null>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isEmbeddedRef = useRef(false);
  const hasReceivedFirstResizeRef = useRef(false);

  const finalContainerId = `superset-dashboard-${dashboardId}`;

  const {
    data: tokenData,
    isLoading: tokenLoading,
    error: tokenError,
    refetch: refetchToken,
  } = useGenerateSupersetEmbedToken({ dashboardId });

  const tokenDataRef = useRef(tokenData);
  const refetchTokenRef = useRef(refetchToken);

  useEffect(() => {
    tokenDataRef.current = tokenData;
  }, [tokenData]);

  useEffect(() => {
    refetchTokenRef.current = refetchToken;
  }, [refetchToken]);

  const getFreshToken = useCallback(async (): Promise<string> => {
    const currentTokenData = tokenDataRef.current;
    const currentRefetch = refetchTokenRef.current;

    try {
      if (currentTokenData?.data?.token && currentTokenData?.data?.expires_at) {
        try {
          const expirationTime = new Date(
            currentTokenData?.data?.expires_at,
          ).getTime();
          const now = Date.now();
          const timeUntilExpiration = expirationTime - now;

          if (timeUntilExpiration > 30 * 1000) {
            return currentTokenData?.data?.token;
          }
        } catch (parseError) {
          console.warn(
            `Failed to parse token expiration for dashboard ${dashboardId}:`,
            parseError,
          );
        }
      }

      if (!currentRefetch) {
        throw new Error("Refetch function not available");
      }
      const result = await currentRefetch();
      const token =
        (result?.data as { token?: string; data?: { token?: string } })
          ?.token ??
        (result?.data as { token?: string; data?: { token?: string } })
          ?.data?.token;
      if (!token) {
        throw new Error("Failed to fetch fresh token: no token in response");
      }
      return token;
    } catch (error) {
      console.error(
        `Failed to fetch fresh token for dashboard ${dashboardId}:`,
        error,
      );
      if (currentTokenData?.data?.token) {
        return currentTokenData?.data?.token;
      }
      throw error;
    }
  }, [dashboardId]);

  const embedSupersetDashboard = useCallback(async (): Promise<boolean> => {
    const currentTokenData = tokenDataRef.current;
    if (!currentTokenData) return false;

    const mountPoint = document.getElementById(finalContainerId);
    if (!mountPoint) {
      return false;
    }

    try {
      setIsEmbedding(true);
      setEmbedError(null);

      const embedUuid = currentTokenData?.data?.dashboard_id || "";

      await embedDashboard({
        id: embedUuid,
        supersetDomain: process.env.NEXT_PUBLIC_BASE_SUPERSET_API || "",
        mountPoint,
        fetchGuestToken: getFreshToken,
        dashboardUiConfig: {
          hideTitle: true,
          filters: { expanded: false },
        },
        iframeSandboxExtras: [
          "allow-top-navigation",
          "allow-popups-to-escape-sandbox",
          "allow-same-origin",
          "allow-scripts",
        ],
        referrerPolicy: "same-origin",
      });
      isEmbeddedRef.current = true;
      setIsEmbedded(true);
      return true;
    } catch (error) {
      console.error(`Failed to embed dashboard ${dashboardId}:`, error);
      setEmbedError("Failed to load dashboard. Please try again.");
      isEmbeddedRef.current = false;
      setIsEmbedding(false);
      return false;
    }
  }, [getFreshToken, finalContainerId, dashboardId]);

  useEffect(() => {
    if (!tokenData || isEmbedding || isEmbeddedRef.current) return;

    const MODAL_MOUNT_DELAY_MS = 400;
    const MAX_RETRIES = 15;
    const RETRY_INTERVAL_MS = 150;

    const attemptEmbed = (retryCount = 0) => {
      if (isEmbeddedRef.current) return;

      embedSupersetDashboard().then((success) => {
        if (success) return;
        if (retryCount < MAX_RETRIES) {
          setTimeout(() => attemptEmbed(retryCount + 1), RETRY_INTERVAL_MS);
        }
      });
    };

    const timer = setTimeout(attemptEmbed, MODAL_MOUNT_DELAY_MS);

    return () => clearTimeout(timer);
  }, [tokenData, isEmbedding, embedSupersetDashboard]);

  useEffect(() => {
    return () => {
      isEmbeddedRef.current = false;
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
        refreshTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
      refreshTimeoutRef.current = null;
    }

    if (!tokenData?.data?.expires_at) return;

    try {
      const expirationTime = new Date(tokenData?.data?.expires_at).getTime();
      const now = Date.now();
      const timeUntilExpiration = expirationTime - now;
      const refreshBuffer = 2 * 60 * 1000;
      const refreshTime = timeUntilExpiration - refreshBuffer;

      if (timeUntilExpiration <= refreshBuffer) {
        refetchToken();
        return;
      }

      if (refreshTime > 0) {
        refreshTimeoutRef.current = setTimeout(() => {
          refetchToken();
        }, refreshTime);
      }
    } catch {
      refreshTimeoutRef.current = setTimeout(
        () => refetchToken(),
        10 * 60 * 1000,
      );
    }

    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
        refreshTimeoutRef.current = null;
      }
    };
  }, [tokenData, refetchToken, dashboardId]);

  useEffect(() => {
    if (!isEmbedded) return;

    const RESIZE_READY_TIMEOUT_MS = 10000;

    const markDashboardReady = () => {
      if (!hasReceivedFirstResizeRef.current) {
        hasReceivedFirstResizeRef.current = true;
        setIsEmbedding(false);
        setIsDashboardReady(true);
      }
    };

    const fallbackTimer = setTimeout(
      markDashboardReady,
      RESIZE_READY_TIMEOUT_MS,
    );

    const timer = setTimeout(() => {
      const container = document.getElementById(finalContainerId);
      if (!container) {
        markDashboardReady();
        return;
      }

      const iframe = container.querySelector("iframe");
      if (!iframe) {
        markDashboardReady();
        return;
      }
      iframe.style.width = "100%";
      iframe.style.height = "100%";

      try {
        iframeResizer(
          {
            log: false,
            checkOrigin: false,
            heightCalculationMethod: "max",
            onResized: () => {
              markDashboardReady();
            },
          },
          iframe,
        );
      } catch (error) {
        console.error(
          `Failed to initialize iframe-resizer for dashboard ${dashboardId}:`,
          error,
        );
        markDashboardReady();
      }
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(fallbackTimer);
    };
  }, [isEmbedded, finalContainerId, dashboardId]);

  return {
    isEmbedding,
    isEmbedded,
    isDashboardReady,
    embedError,
    tokenLoading,
    tokenError,
    tokenData,
    finalContainerId,
    refetchToken,
    getFreshToken,
    embedSupersetDashboard,
  };
}
