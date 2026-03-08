/**
 * The throttle for the user activity in milliseconds.
 * This is used to prevent the session expiration check from being triggered too often.
 * Default: 1 second
 */
export const UserActivityThrottleInMs = 1000;

/**
 * The interval for checking the session expiration in milliseconds.
 * This is used to check the session expiration at regular intervals.
 * Default: 1 second
 */
export const SessionExpirationCheckIntervalInMs = 1000;

export const ONE_SECOND_IN_MS = 1000;

/**
 * The timeout for the session inactivity in milliseconds.
 * This is used to determine if the session has expired.
 * Default: 30 minutes
 */
export const SessionInactivityTimeoutInMs =
  Number(process.env.NEXT_PUBLIC_SESSION_INACTIVITY_TIMEOUT_IN_SECONDS || 5) *
  ONE_SECOND_IN_MS;
