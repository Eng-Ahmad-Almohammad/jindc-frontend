"use server";

import type { ApiClientProps } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";

/**
 * Attempts to refresh the access token using the refresh token from cookies.
 * If refresh succeeds, updates the access token in cookies.
 * If refresh fails with 401, clears auth cookies (client will handle redirect).
 * @param baseUrl - The base URL for the API
 * @param lang - The language locale
 * @returns The new access token if refresh succeeds, null otherwise
 */
export async function refreshAccessToken({
  baseUrl,
  onTokensRefreshed,
  clearSession,
  refreshToken,
}: ApiClientProps<null>): Promise<{
  newAccessToken: string;
  newRefreshToken: string;
} | null> {
  try {
    if (!refreshToken) {
      console.error("\n\nNo refresh token found\n\n");
      await clearSession?.();
      return null;
    }

    const refreshUrl = `${baseUrl}/api/v1${BackendEndpoints.REFRESH_TOKEN}`;

    const response = await fetch(refreshUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        refresh: refreshToken,
      }),
    });

    if (response?.status === 401) {
      console.error("\n\nFailed to refresh access token\n\n");
      await clearSession?.();
      return null;
    }

    const parsedResponse = await response.json();

    // Extract the new access token from the response
    // The response structure may vary, so we check common field names
    const newAccessToken = parsedResponse?.data?.access;
    const newRefreshToken = parsedResponse?.data?.refresh;

    if (newAccessToken) {
      await onTokensRefreshed?.({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      });

      return { newAccessToken, newRefreshToken };
    }

    return null;
  } catch (error) {
    console.error(
      "\n\nUnknown error while refreshing access token:",
      error,
      "\n\n",
    );
    await clearSession?.();

    return null;
  }
}
