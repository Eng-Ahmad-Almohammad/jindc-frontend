"use client";

import { clearSession, getCookieAction } from "@/actions";
import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import {
  BackendEndpoints,
  PreservedKeys,
  UserRoutes,
} from "@workspace/constants";
import { clearSessionInactivityState } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { signOut } from "next-auth/react";

export function useLogout() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async () => {
      clearSessionInactivityState({});

      const accessToken = await getCookieAction({
        key: PreservedKeys.ACCESS_TOKEN,
      });
      const refreshToken = await getCookieAction({
        key: PreservedKeys.REFRESH_TOKEN,
      });

      await apiPost({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.LOGOUT_KEYCLOAk,
        lang,
        headers: {
          Authorization: `Bearer ${accessToken || ""}`,
        },
        body: {
          refresh_token: refreshToken || "",
        },
      });

      await clearSession();

      await signOut({
        redirect: true,
        callbackUrl: UserRoutes.LOGIN_PAGE,
      });
    },
  });
}
