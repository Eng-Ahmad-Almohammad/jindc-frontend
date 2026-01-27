"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import {
  BackendEndpoints,
  PreservedKeys,
  UserRoutes,
} from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { deleteCookieAction, getCookieAction } from "@workspace/utils";
import { signOut } from "next-auth/react";

export function useLogout() {
  const { lang } = useI18n();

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

      await deleteCookieAction(PreservedKeys.ACCESS_TOKEN);
      await deleteCookieAction(PreservedKeys.REFRESH_TOKEN);
      await deleteCookieAction(PreservedKeys.LANG);

      await signOut({
        redirect: true,
        callbackUrl: UserRoutes.LOGIN_PAGE,
      });
    },
  });
}
