"use server";

import { PreservedKeys } from "@workspace/constants";
import { cookies } from "next/headers";

/**
 * Sets a cookie in the response. Use only from app Server Actions or Route Handlers.
 */
export async function setCookieAction({
  key,
  value,
}: {
  key: string;
  value: string;
}): Promise<void> {
  try {
    const cookieStore = await cookies();

    const isHttps = (process.env.NEXT_PUBLIC_USE_HTTPS || "false") === "true";
    const isProd = process.env.NODE_ENV === "production";
    const secure = isProd && isHttps;

    cookieStore.set({
      name: key,
      value,
      secure,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
  } catch (error) {
    console.error("Error setting cookie:", error);
  }
}

/**
 * Reads a cookie by key. Returns the cookie or null if not found.
 */
export async function getCookieAction({
  key,
}: {
  key: string;
}): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(key)?.value || null;
  } catch (error) {
    console.error("Error getting cookie:", error);
    return null;
  }
}

/**
 * Deletes a cookie by key and path.
 */
export async function deleteCookieAction({
  key,
}: {
  key: string;
}): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete({
      name: key,
      path: "/",
    });
  } catch (error) {
    console.error("Error deleting cookie:", error);
  }
}

/**
 * Persists refreshed auth tokens via app cookies.
 * Pass as onTokensRefreshed when calling api Get/Post/Put/Patch/Delete so 401 refresh works.
 */
export async function onTokensRefreshed({
  accessToken,
  refreshToken,
}: {
  accessToken: string;
  refreshToken: string;
}) {
  await setCookieAction({
    key: PreservedKeys.ACCESS_TOKEN,
    value: accessToken,
  });
  await setCookieAction({
    key: PreservedKeys.REFRESH_TOKEN,
    value: refreshToken,
  });
}

export async function clearSession() {
  await deleteCookieAction({
    key: PreservedKeys.ACCESS_TOKEN,
  });
  await deleteCookieAction({
    key: PreservedKeys.REFRESH_TOKEN,
  });
}

const LANG_COOKIE_KEY = "lang";
const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

/**
 * Sets the "lang" cookie for routing fallbacks when switching language.
 */
export async function setLangCookieAction({
  lang,
}: {
  lang: "ar" | "en";
}): Promise<void> {
  try {
    const cookieStore = await cookies();
    const isHttps =
      (process.env.NEXT_PUBLIC_USE_HTTPS || "false") === "true";
    const isProd = process.env.NODE_ENV === "production";
    const secure = isProd && isHttps;

    cookieStore.set({
      name: LANG_COOKIE_KEY,
      value: lang,
      path: "/",
      maxAge: LANG_COOKIE_MAX_AGE,
      sameSite: "lax",
      secure,
      httpOnly: false,
    });
  } catch (error) {
    console.error("Error setting lang cookie:", error);
  }
}