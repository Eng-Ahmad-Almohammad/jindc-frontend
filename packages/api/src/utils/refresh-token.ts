"use server";

import {
  BackendEndpoints,
  PreservedKeys,
  UserRoutes,
} from "@workspace/constants";
import { getCookieAction, setCookieAction } from "@workspace/utils";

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
}: {
  baseUrl: string;
}): Promise<{ newAccessToken: string; newRefreshToken: string } | null> {
  try {
    const refreshToken = await getCookieAction(PreservedKeys.REFRESH_TOKEN);

    if (!refreshToken?.value) {
      await fetch(`${baseUrl}${UserRoutes.CLEAR_SESSION_PAGE}`, {
        method: "GET",
      });
    }

    const refreshUrl = `${baseUrl}/api/v1${BackendEndpoints.REFRESH_TOKEN}`;

    const response = await fetch(refreshUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        refresh: refreshToken?.value,
      }),
    });

    if (!response?.ok || !response?.status || response?.status > 299) {
      await fetch(`${baseUrl}${UserRoutes.CLEAR_SESSION_PAGE}`, {
        method: "GET",
      });
    }

    const parsedResponse = await response.json();

    // Extract the new access token from the response
    // The response structure may vary, so we check common field names
    const newAccessToken = parsedResponse?.data?.access;
    const newRefreshToken = parsedResponse?.data?.refresh;

    if (newAccessToken) {
      await setCookieAction(PreservedKeys.ACCESS_TOKEN, newAccessToken);
      await setCookieAction(PreservedKeys.REFRESH_TOKEN, newRefreshToken);

      return { newAccessToken, newRefreshToken };
    }

    return null;
  } catch (error) {
    console.error("Error refreshing access token:", error);

    await fetch(`${baseUrl}${UserRoutes.CLEAR_SESSION_PAGE}`, {
      method: "GET",
    });

    return null;
  }
}
