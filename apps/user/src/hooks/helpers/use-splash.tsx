"use client";

import { PreservedKeys, UserRoutes } from "@workspace/constants";
import { startSessionInactivityTimer } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function useSplash() {
  const { lang } = useI18n();
  const searchParams = useSearchParams();

  const accessToken = searchParams.get(PreservedKeys.ADMIN_ACCESS_TOKEN);
  const refreshToken = searchParams.get(PreservedKeys.ADMIN_REFRESH_TOKEN);

  useEffect(() => {
    if (accessToken && refreshToken) {
      startSessionInactivityTimer({});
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
