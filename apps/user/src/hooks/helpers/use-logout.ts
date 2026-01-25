"use client";

import { deleteCookieAction } from "@/actions";
import { useMutation } from "@tanstack/react-query";
import { PreservedKeys, UserRoutes } from "@workspace/constants";
import { signOut } from "next-auth/react";

export function useLogout() {
  return useMutation({
    mutationFn: async () => {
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
