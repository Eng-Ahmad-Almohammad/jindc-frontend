"use server";

import { PreservedKeys } from "@workspace/constants";
import { Cookie } from "@workspace/types";
import { cookies } from "next/headers";

export async function setCookieAction(
  key: string,
  value: string,
): Promise<void> {
  try {
    const cookieStore = await cookies();

    // Check if we're on HTTPS - only set secure flag if actually using HTTPS
    // This allows cookies to work on HTTP test servers
    const isHttps = (process.env.NEXT_PUBLIC_USE_HTTPS || "false") === "true";
    const isProd = process.env.NODE_ENV === "production";
    // Only use secure in production AND if explicitly using HTTPS
    const secure = isProd && isHttps;

    cookieStore.set(key, value, {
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

export async function getCookieAction(key: string): Promise<Cookie | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(key) || null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function deleteCookieAction(key: string): Promise<void> {
  try {
    const cookieStore = await cookies();

    cookieStore.delete({
      name: key,
      path: "/",
    });
  } catch (error) {
    console.error(error);
  }
}

/**
 * Clears all authentication-related cookies.
 * Client-side code (like auth guard) will detect missing tokens and handle redirect.
 */
export async function clearAuthCookies(): Promise<void> {
  try {
    await deleteCookieAction(PreservedKeys.ACCESS_TOKEN);
    await deleteCookieAction(PreservedKeys.REFRESH_TOKEN);
    await deleteCookieAction(PreservedKeys.LANG);
  } catch (error) {
    console.error("Error clearing auth cookies:", error);
  }
}
