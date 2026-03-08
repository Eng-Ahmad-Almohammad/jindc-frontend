"use client";

import { PreservedKeys } from "@workspace/constants";


function getStorageKey({
  storageKeyPrefix,
  key,
}: {
  storageKeyPrefix?: string;
  key: string;
}) {
  return `${storageKeyPrefix}-${key}`;
}

function isBrowserEnvironment() {
  return typeof window !== "undefined";
}

/**
 * Starts a new inactivity session timer by storing login and activity timestamps.
 */
export function startSessionInactivityTimer({
  storageKeyPrefix = PreservedKeys.SESSION_INACTIVITY_STORAGE_PREFIX,
  now = Date.now(),
}: {
  storageKeyPrefix?: string;
  now?: number;
}) {
  if (!isBrowserEnvironment()) return;

  const loginAtKey = getStorageKey({
    storageKeyPrefix,
    key: PreservedKeys.SESSION_INACTIVITY_LOGIN_AT_STORAGE_KEY,
  });
  const lastActivityAtKey = getStorageKey({
    storageKeyPrefix,
    key: PreservedKeys.SESSION_INACTIVITY_LAST_ACTIVITY_STORAGE_KEY,
  });

  localStorage.setItem(loginAtKey, String(now));
  localStorage.setItem(lastActivityAtKey, String(now));
}

/**
 * Updates the latest activity timestamp for the currently tracked session.
 */
export function registerSessionActivity({
  storageKeyPrefix = PreservedKeys.SESSION_INACTIVITY_STORAGE_PREFIX,
  now = Date.now(),
}: {
  storageKeyPrefix?: string;
  now?: number;
}) {
  if (!isBrowserEnvironment()) return;

  const loginAtKey = getStorageKey({
    storageKeyPrefix,
    key: PreservedKeys.SESSION_INACTIVITY_LOGIN_AT_STORAGE_KEY,
  });
  const lastActivityAtKey = getStorageKey({
    storageKeyPrefix,
    key: PreservedKeys.SESSION_INACTIVITY_LAST_ACTIVITY_STORAGE_KEY,
  });

  const loginAt = localStorage.getItem(loginAtKey);

  if (!loginAt) return;

  localStorage.setItem(lastActivityAtKey, String(now));
}

/**
 * Removes inactivity timer state from browser storage.
 */
export function clearSessionInactivityState({
  storageKeyPrefix = PreservedKeys.SESSION_INACTIVITY_STORAGE_PREFIX,
}: {
  storageKeyPrefix?: string;
}) {
  if (!isBrowserEnvironment()) return;

  const loginAtKey = getStorageKey({
    storageKeyPrefix,
    key: PreservedKeys.SESSION_INACTIVITY_LOGIN_AT_STORAGE_KEY,
  });
  const lastActivityAtKey = getStorageKey({
    storageKeyPrefix,
    key: PreservedKeys.SESSION_INACTIVITY_LAST_ACTIVITY_STORAGE_KEY,
  });

  localStorage.removeItem(loginAtKey);
  localStorage.removeItem(lastActivityAtKey);
}

/**
 * Reads stored login and last activity timestamps.
 */
export function getSessionInactivityState({
  storageKeyPrefix = PreservedKeys.SESSION_INACTIVITY_STORAGE_PREFIX,
}: {
  storageKeyPrefix?: string;
}) {
  if (!isBrowserEnvironment()) {
    return {
      loginAt: null,
      lastActivityAt: null,
    };
  }

  const loginAt = localStorage.getItem(
    getStorageKey({
      storageKeyPrefix,
      key: PreservedKeys.SESSION_INACTIVITY_LOGIN_AT_STORAGE_KEY,
    }),
  );

  const lastActivityAt = localStorage.getItem(
    getStorageKey({
      storageKeyPrefix,
      key: PreservedKeys.SESSION_INACTIVITY_LAST_ACTIVITY_STORAGE_KEY,
    }),
  );

  return {
    loginAt: loginAt ? Number(loginAt) : null,
    lastActivityAt: lastActivityAt ? Number(lastActivityAt) : null,
  };
}

/**
 * Checks whether the inactivity period has exceeded the configured timeout.
 */
export function hasSessionInactivityExpired({
  inactivityTimeoutInMs,
  storageKeyPrefix = PreservedKeys.SESSION_INACTIVITY_STORAGE_PREFIX,
  now = Date.now(),
}: {
  inactivityTimeoutInMs: number;
  storageKeyPrefix?: string;
  now?: number;
}) {
  const { lastActivityAt } = getSessionInactivityState({ storageKeyPrefix });

  if (!lastActivityAt) return false;

  return now - lastActivityAt >= inactivityTimeoutInMs;
}
