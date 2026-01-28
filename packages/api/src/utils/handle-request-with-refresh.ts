import { refreshAccessToken } from "@workspace/api";

/**
 * Handles a fetch request with automatic token refresh on 401 errors.
 * If the request returns 401, attempts to refresh the access token and retries the request.
 * If refresh fails, returns an error response.
 * @param params - Request parameters
 * @returns The fetch Response object
 */
export async function handleRequestWithRefresh({
  url,
  headers,
  method,
  body,
  cache,
  next,
  baseUrl,
}: {
  url: string;
  headers: Record<string, string>;
  method: string;
  body?: string;
  cache?: RequestCache;
  next?: Record<string, unknown>;
  baseUrl: string;
}): Promise<Response> {
  let response = await fetch(url, {
    method,
    headers,
    cache,
    ...next,
    body,
  });

  // Handle 401 Unauthorized - try to refresh token
  if (response.status === 401) {
    const newAccessToken = await refreshAccessToken({ baseUrl });

    if (newAccessToken) {
      // Retry the request with the new access token
      const retryHeaders = {
        ...headers,
        Authorization: `Bearer ${newAccessToken}`,
      };

      response = await fetch(url, {
        method,
        headers: retryHeaders,
        cache,
        ...next,
        body,
      });
    }
  }

  return response;
}
