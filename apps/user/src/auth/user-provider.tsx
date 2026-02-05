"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useAuthStore } from "@/stores";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AuthUser, PermissionsMatrix } from "@workspace/types";
import { useSession } from "next-auth/react";
import { ReactNode, useEffect } from "react";

type UserProviderProps = {
  children: ReactNode;
};

export function UserProvider({ children }: UserProviderProps) {
  const { setUser, setPermissionsMatrix } = useAuthStore();
  const { data: session } = useSession();
  const { lang } = useI18n();

  // fetch user data for logged-in-required routes
  useEffect(() => {
    (async () => {
      const userId = session?.user?.user_id;

      if (!userId) return;

      const user = await apiGet<AuthUser>({
        baseUrl: BASE_BACKEND_API,
        lang,
        endpoint: BackendEndpoints.GET_USER_DETAILS,
        endpointReplacements: {
          USER_ID: userId,
        },
      });

      if (!user?.data?.id) return;

      setUser(user?.data);

      const permissionsMatrix: Partial<PermissionsMatrix> = {};

      user?.data?.effective_permissions?.forEach(({ code }) => {
        if (code) {
          permissionsMatrix[code] = true;
        }
      });

      setPermissionsMatrix(permissionsMatrix);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return children;
}
