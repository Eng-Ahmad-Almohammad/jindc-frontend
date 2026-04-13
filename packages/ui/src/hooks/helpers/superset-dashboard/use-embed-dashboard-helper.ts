"use client";

import { embedDashboard } from "@superset-ui/embedded-sdk";
import { useGenerateSupersetEmbedToken } from "@workspace/ui";
import { iframeResizer } from "iframe-resizer";
import { useCallback, useEffect, useRef, useState } from "react";

export function useEmbedDashboardHelper({
  dashboardId,
  BASE_BACKEND_API,
}: {
  dashboardId: string;
  BASE_BACKEND_API: string;
}) {
  const [isEmbedding, setIsEmbedding] = useState(false);
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [isDashboardReady, setIsDashboardReady] = useState(false);
  const [embedError, setEmbedError] = useState<string | null>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isEmbeddedRef = useRef(false);
  const hasReceivedFirstResizeRef = useRef(false);
  const lastRefetchAtRef = useRef(0);
  const MIN_MS_BETWEEN_REFETCHES = 1000;

  const finalContainerId = `superset-dashboard-${dashboardId}`;

  const {
    data: tokenData,
    isLoading: tokenLoading,
    error: tokenError,
    refetch: refetchToken,
  } = useGenerateSupersetEmbedToken({ dashboardId, BASE_BACKEND_API });

  useEffect(() => {
    isEmbeddedRef.current = false;
    hasReceivedFirstResizeRef.current = false;
    setIsEmbedding(false);
    setIsEmbedded(false);
    setIsDashboardReady(false);
    setEmbedError(null);

    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
      refreshTimeoutRef.current = null;
    }

    const container = document.getElementById(finalContainerId);
    if (container) {
      container.innerHTML = "";
    }
  }, [dashboardId, finalContainerId]);

  const refetchWithGap = useCallback(async () => {
    const now = Date.now();
    const elapsed = now - lastRefetchAtRef.current;
    if (elapsed < MIN_MS_BETWEEN_REFETCHES) {
      await new Promise((resolve) =>
        setTimeout(resolve, MIN_MS_BETWEEN_REFETCHES - elapsed),
      );
    }
    lastRefetchAtRef.current = Date.now();
    return refetchToken();
  }, [refetchToken]);

  // Refs to store latest values without causing re-renders
  const tokenDataRef = useRef(tokenData);
  const refetchWithGapRef = useRef(refetchWithGap);

  // Keep refs in sync with latest values
  useEffect(() => {
    tokenDataRef.current = tokenData;
  }, [tokenData]);

  useEffect(() => {
    refetchWithGapRef.current = refetchWithGap;
  }, [refetchWithGap]);

  // Dynamic token fetcher - always returns a fresh token when SDK requests it
  // Using refs to avoid dependency on tokenData which causes re-renders
  const getFreshToken = useCallback(async (): Promise<string> => {
    const currentTokenData = tokenDataRef.current;
    const refetchThrottled = refetchWithGapRef.current;

    try {
      // If we have cached token data, check if it's still valid
      if (currentTokenData?.data?.token && currentTokenData?.data?.expires_at) {
        try {
          const expirationTime = new Date(
            currentTokenData?.data?.expires_at,
          ).getTime();
          const now = Date.now();
          const timeUntilExpiration = expirationTime - now;

          // If token is still valid for more than 30 seconds, use it
          if (timeUntilExpiration > 30 * 1000) {
            return currentTokenData?.data?.token;
          }
        } catch (parseError) {
          // If parsing fails, proceed to fetch fresh token
          console.warn(
            `Failed to parse token expiration for dashboard ${dashboardId}:`,
            parseError,
          );
        }
      }

      // Fetch a fresh token
      if (!refetchThrottled) {
        console.error("Refetch function not available");
        return "";
      }
      const result = await refetchThrottled();
      if (!result?.data?.data?.token) {
        console.error("Failed to fetch fresh token: no token in response");
        return "";
      }
      return result?.data?.data?.token;
    } catch (error) {
      console.error(
        `Failed to fetch fresh token for dashboard ${dashboardId}:`,
        error,
      );
      // Last resort: fallback to cached token if available (even if expired)
      if (currentTokenData?.data?.token) {
        console.warn(
          `Using cached token as fallback for dashboard ${dashboardId}`,
        );
        return currentTokenData?.data?.token;
      }

      console.error("Failed to fetch fresh token: no token in response");
      return "";
    }
  }, [dashboardId]);

  const embedSupersetDashboard = useCallback(async () => {
    const currentTokenData = tokenDataRef.current;
    if (!currentTokenData) return;

    try {
      setIsEmbedding(true);
      setEmbedError(null);

      // Use dashboard_id from token response as embed_uuid
      const embedUuid = currentTokenData?.data?.dashboard_id || "";

      await embedDashboard({
        id: embedUuid,
        supersetDomain: process.env.NEXT_PUBLIC_BASE_SUPERSET_API || "",
        mountPoint: document.getElementById(finalContainerId)!,
        fetchGuestToken: getFreshToken, // ✅ Dynamic token fetching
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
    } catch (error) {
      console.error(`Failed to embed dashboard ${dashboardId}:`, error);
      setEmbedError("Failed to load dashboard. Please try again.");
      isEmbeddedRef.current = false;
      setIsEmbedding(false);
    }
  }, [getFreshToken, finalContainerId, dashboardId]);

  useEffect(() => {
    // Only embed once - prevent re-embedding when token refreshes
    if (tokenData && !isEmbedding && !isEmbeddedRef.current) {
      embedSupersetDashboard();
    }
  }, [tokenData, isEmbedding, embedSupersetDashboard]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isEmbeddedRef.current = false;
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
        refreshTimeoutRef.current = null;
      }
    };
  }, []);

  // Proactive token refresh - refresh token before it expires
  // This only updates the token in React Query cache, doesn't trigger re-embedding
  useEffect(() => {
    // Clear any existing timeout
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
      refreshTimeoutRef.current = null;
    }

    if (!tokenData?.data?.expires_at) {
      return;
    }

    try {
      // Parse expiration time
      const expirationTime = new Date(tokenData?.data?.expires_at).getTime();
      const now = Date.now();
      const timeUntilExpiration = expirationTime - now;

      // Refresh buffer: 2 minutes before expiration
      const refreshBuffer = 2 * 60 * 1000; // 2 minutes in milliseconds
      const refreshTime = timeUntilExpiration - refreshBuffer;

      // If token expires soon or already expired, refresh immediately
      if (timeUntilExpiration <= refreshBuffer) {
        void refetchWithGap();
        return;
      }

      // Set up automatic refresh before expiration
      if (refreshTime > 0) {
        refreshTimeoutRef.current = setTimeout(() => {
          // This will update tokenDataRef.current via the useEffect above
          // The SDK will use the fresh token via getFreshToken when needed
          void refetchWithGap();
        }, refreshTime);
      }
    } catch (error) {
      console.error(
        `Failed to parse token expiration for dashboard ${dashboardId}:`,
        error,
      );
      // If parsing fails, refresh after a conservative time (10 minutes)
      refreshTimeoutRef.current = setTimeout(
        () => {
          void refetchWithGap();
        },
        10 * 60 * 1000,
      );
    }

    // Cleanup function
    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
        refreshTimeoutRef.current = null;
      }
    };
  }, [tokenData, refetchWithGap, dashboardId]);

  // Initialize iframe-resizer after dashboard is embedded; hide loading when resize completes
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
            log: true,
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
    refetchToken: refetchWithGap,
    getFreshToken,
    embedSupersetDashboard,
  };
}
