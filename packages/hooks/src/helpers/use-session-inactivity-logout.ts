"use client";

import {
  SessionExpirationCheckIntervalInMs,
  SessionInactivityTimeoutInMs,
  UserActivityThrottleInMs,
} from "@workspace/constants";
import { useEffect, useRef } from "react";

import {
  clearSessionInactivityState,
  getSessionInactivityState,
  hasSessionInactivityExpired,
  registerSessionActivity,
  startSessionInactivityTimer,
} from "./session-inactivity";

export function useSessionInactivityLogout({
  isAuthenticated,
  onSessionExpired,
  inactivityTimeoutInMs = SessionInactivityTimeoutInMs,
  storageKeyPrefix,
}: {
  isAuthenticated: boolean;
  onSessionExpired: () => Promise<void> | void;
  inactivityTimeoutInMs?: number;
  storageKeyPrefix?: string;
}) {
  const onSessionExpiredRef = useRef(onSessionExpired);
  const isSessionExpiringRef = useRef(false);
  const latestUserActivityRef = useRef(0);

  useEffect(() => {
    onSessionExpiredRef.current = onSessionExpired;
  }, [onSessionExpired]);

  useEffect(() => {
    if (!isAuthenticated || typeof window === "undefined") {
      isSessionExpiringRef.current = false;
      return;
    }

    const { loginAt, lastActivityAt } = getSessionInactivityState({
      storageKeyPrefix,
    });

    if (!loginAt || !lastActivityAt) {
      startSessionInactivityTimer({ storageKeyPrefix });
    }

    const handleSessionExpiration = async () => {
      if (
        !hasSessionInactivityExpired({
          inactivityTimeoutInMs,
          storageKeyPrefix,
        })
      ) {
        return;
      }

      if (isSessionExpiringRef.current) return;

      isSessionExpiringRef.current = true;
      clearSessionInactivityState({ storageKeyPrefix });

      try {
        await onSessionExpiredRef.current();
      } catch (error) {
        isSessionExpiringRef.current = false;
        console.error("Error on session inactivity logout:", error);
      }
    };

    const handleUserActivity = () => {
      const now = Date.now();

      if (now - latestUserActivityRef.current < UserActivityThrottleInMs)
        return;

      latestUserActivityRef.current = now;

      if (
        hasSessionInactivityExpired({
          inactivityTimeoutInMs,
          storageKeyPrefix,
          now,
        })
      ) {
        void handleSessionExpiration();
        return;
      }

      void handleSessionExpiration();
      registerSessionActivity({
        storageKeyPrefix,
        now,
      });
    };

    const handleWindowFocus = () => {
      void handleSessionExpiration();
    };

    const sessionExpirationIntervalId = window.setInterval(() => {
      void handleSessionExpiration();
    }, SessionExpirationCheckIntervalInMs);

    window.addEventListener("mousemove", handleUserActivity, { passive: true });
    window.addEventListener("mousedown", handleUserActivity, { passive: true });
    window.addEventListener("keydown", handleUserActivity, { passive: true });
    window.addEventListener("scroll", handleUserActivity, { passive: true });
    window.addEventListener("touchstart", handleUserActivity, {
      passive: true,
    });
    window.addEventListener("focus", handleWindowFocus);

    document.addEventListener("visibilitychange", handleWindowFocus);

    return () => {
      window.clearInterval(sessionExpirationIntervalId);

      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("mousedown", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.removeEventListener("scroll", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
      window.removeEventListener("focus", handleWindowFocus);

      document.removeEventListener("visibilitychange", handleWindowFocus);
    };
  }, [inactivityTimeoutInMs, isAuthenticated, storageKeyPrefix]);
}
