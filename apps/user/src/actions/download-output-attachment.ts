"use server";

import { getAuthProps } from "@/api/auth-props";
import { BASE_BACKEND_API } from "@/constants";
import { refreshAccessToken } from "@workspace/api";
import type { Lang } from "@workspace/i18n";

export type DownloadOutputAttachmentResult =
  | { ok: true; bytes: Uint8Array; contentType: string }
  | { ok: false; message: string };

function hrefToAbsoluteUrl(href: string): string {
  if (href.startsWith("http://") || href.startsWith("https://")) return href;
  const base = BASE_BACKEND_API.replace(/\/$/, "");
  const path = href.startsWith("/") ? href : `/${href}`;
  return `${base}${path}`;
}

/**
 * Downloads an existing output attachment using the same Bearer auth as other API calls.
 * Browser fetch cannot attach the token, so this must run on the server.
 */
export async function downloadOutputAttachmentBlobBytes(
  href: string,
  lang: Lang | string,
): Promise<DownloadOutputAttachmentResult> {
  if (!href.trim()) return { ok: false, message: "Missing attachment href" };

  const auth = await getAuthProps();
  const url = hrefToAbsoluteUrl(href);

  const fetchBlob = async (accessToken?: string) => {
    const headers: Record<string, string> = {
      "Accept-Language": String(lang),
    };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    return fetch(url, { headers, cache: "no-store" });
  };

  let res = await fetchBlob(auth.accessToken);

  if (res.status === 401 && auth.refreshToken) {
    const tokens = await refreshAccessToken({
      baseUrl: BASE_BACKEND_API,
      lang,
      endpoint: "/",
      refreshToken: auth.refreshToken,
      clearSession: auth.clearSession,
      onTokensRefreshed: auth.onTokensRefreshed,
    });
    if (tokens) {
      res = await fetchBlob(tokens.newAccessToken);
    }
  }

  if (!res.ok) {
    return {
      ok: false,
      message: `Failed to download attachment (${res.status})`,
    };
  }

  const buffer = await res.arrayBuffer();
  const contentType =
    res.headers.get("content-type") || "application/octet-stream";

  return {
    ok: true,
    bytes: new Uint8Array(buffer),
    contentType,
  };
}
