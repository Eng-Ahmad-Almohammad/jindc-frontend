"use client";

import { getUserPermissionsAction } from "@/actions";
import { useAuthStore } from "@/stores";
import { useI18n } from "@workspace/i18n";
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

      const { user, permissionsMatrix } = await getUserPermissionsAction({
        userId,
        lang,
      });

      if (!user?.id || !permissionsMatrix) return;

      setUser(user);
      setPermissionsMatrix(permissionsMatrix);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return children;
}
