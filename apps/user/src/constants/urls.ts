export const BASE_BACKEND_API = process.env.NEXT_PUBLIC_BASE_BACKEND_API || "";
export const BASE_SUPERSET_API =
  process.env.NEXT_PUBLIC_BASE_SUPERSET_API || "";

/**
 * Builds the full download URL for a help center media file endpoint.
 * @param endpoint - The media file endpoint path (e.g. from card.media_file).
 * @returns The full URL prefixed with the backend base URL.
 */
export function getHelpCenterMediaFileDownloadUrl(endpoint: string): string {
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${BASE_BACKEND_API}${path}`;
}
