"use client";

import { Spinner } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

export function SplashPage() {
  const { lang, locale } = useI18n();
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

  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen">
      <Spinner color="primary" size="lg" />

      <p>{locale.user.auth.splash.description}</p>
    </div>
  );
}
