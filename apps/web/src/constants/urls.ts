export const BASE_BACKEND_API = process.env.NEXT_PUBLIC_BASE_BACKEND_API || "";
export const BASE_SUPERSET_API =
  process.env.NEXT_PUBLIC_BASE_SUPERSET_API || "";

/**
 * Builds the full download URL for a media file (e.g. proof_document).
 * @param endpoint - The media file path (relative or absolute).
 * @returns The full URL prefixed with the backend base URL.
 */
export function getMediaFileDownloadUrl(endpoint: string): string {
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${BASE_BACKEND_API}${path}`;
}
