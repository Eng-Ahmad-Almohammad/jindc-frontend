"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function useSplash() {
  const { lang } = useI18n();
  const searchParams = useSearchParams();

  const accessToken = searchParams.get("access_token");
  const refreshToken = searchParams.get("refresh_token");

  useEffect(() => {
    if (accessToken && refreshToken) {
      signIn("credentials", {
        callbackUrl: `/${lang}${UserRoutes.HOME_PAGE}`,
        redirect: true,
        accessToken,
        refreshToken,
      });
    }
  }, [accessToken, refreshToken, lang]);

  return {
    accessToken,
    refreshToken,
  };
}
