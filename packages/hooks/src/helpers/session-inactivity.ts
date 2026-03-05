"use client";

const SessionInactivityStoragePrefix = "session-inactivity";
const SessionInactivityLoginAtStorageKey = "login-at";
const SessionInactivityLastActivityStorageKey = "last-activity-at";

export const SessionInactivityTimeoutInMs = 30 * 60 * 1000;

function getStorageKey({
  storageKeyPrefix = SessionInactivityStoragePrefix,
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
  storageKeyPrefix = SessionInactivityStoragePrefix,
  now = Date.now(),
}: {
  storageKeyPrefix?: string;
  now?: number;
}) {
  if (!isBrowserEnvironment()) return;

  const loginAtKey = getStorageKey({
    storageKeyPrefix,
    key: SessionInactivityLoginAtStorageKey,
  });
  const lastActivityAtKey = getStorageKey({
    storageKeyPrefix,
    key: SessionInactivityLastActivityStorageKey,
  });

  localStorage.setItem(loginAtKey, String(now));
  localStorage.setItem(lastActivityAtKey, String(now));
}

/**
 * Updates the latest activity timestamp for the currently tracked session.
 */
export function registerSessionActivity({
  storageKeyPrefix = SessionInactivityStoragePrefix,
  now = Date.now(),
}: {
  storageKeyPrefix?: string;
  now?: number;
}) {
  if (!isBrowserEnvironment()) return;

  const loginAtKey = getStorageKey({
    storageKeyPrefix,
    key: SessionInactivityLoginAtStorageKey,
  });
  const lastActivityAtKey = getStorageKey({
    storageKeyPrefix,
    key: SessionInactivityLastActivityStorageKey,
  });

  const loginAt = localStorage.getItem(loginAtKey);

  if (!loginAt) return;

  localStorage.setItem(lastActivityAtKey, String(now));
}

/**
 * Removes inactivity timer state from browser storage.
 */
export function clearSessionInactivityState({
  storageKeyPrefix = SessionInactivityStoragePrefix,
}: {
  storageKeyPrefix?: string;
}) {
  if (!isBrowserEnvironment()) return;

  const loginAtKey = getStorageKey({
    storageKeyPrefix,
    key: SessionInactivityLoginAtStorageKey,
  });
  const lastActivityAtKey = getStorageKey({
    storageKeyPrefix,
    key: SessionInactivityLastActivityStorageKey,
  });

  localStorage.removeItem(loginAtKey);
  localStorage.removeItem(lastActivityAtKey);
}

/**
 * Reads stored login and last activity timestamps.
 */
export function getSessionInactivityState({
  storageKeyPrefix = SessionInactivityStoragePrefix,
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
      key: SessionInactivityLoginAtStorageKey,
    }),
  );
  const lastActivityAt = localStorage.getItem(
    getStorageKey({
      storageKeyPrefix,
      key: SessionInactivityLastActivityStorageKey,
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
  storageKeyPrefix = SessionInactivityStoragePrefix,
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
