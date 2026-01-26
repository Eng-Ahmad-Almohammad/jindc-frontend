"use server";

import { Cookie } from "@workspace/types";
import { cookies } from "next/headers";

export async function setCookieAction(
  key: string,
  value: string,
): Promise<void> {
  try {
    const cookieStore = await cookies();

    const isProd = process.env.NODE_ENV === "production";

    cookieStore.set(key, value, {
      secure: isProd,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
  } catch (error) {
    console.error(error);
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
