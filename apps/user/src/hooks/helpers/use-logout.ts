"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import {
  BackendEndpoints,
  PreservedKeys,
  UserRoutes,
} from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { getCookieAction } from "@workspace/utils";
import { signOut } from "next-auth/react";

export function useLogout() {
  const { lang } = useI18n();
  const { push } = useCustomRouter();

  return useMutation({
    mutationFn: async () => {
      const accessToken = await getCookieAction(PreservedKeys.ACCESS_TOKEN);
      const refreshToken = await getCookieAction(PreservedKeys.REFRESH_TOKEN);

      await apiPost({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.LOGOUT,
        lang,
        headers: {
          Authorization: `Bearer ${accessToken?.value}`,
        },
        body: {
          refresh_token: refreshToken?.value,
        },
      });

      await signOut({
        redirect: false,
      });

      await fetch(`${BASE_BACKEND_API}${UserRoutes.CLEAR_SESSION_PAGE}`, {
        method: "GET",
      });

      push({ href: UserRoutes.LOGIN_PAGE });
    },
  });
}
