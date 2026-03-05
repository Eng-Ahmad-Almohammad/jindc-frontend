"use client";

import { useLogout } from "@/hooks/helpers";
import { useSessionInactivityLogout } from "@workspace/hooks";
import { useSession } from "next-auth/react";
import { useCallback } from "react";

export function SessionInactivityHandler() {
  const { status } = useSession();
  const { mutateAsync: logout } = useLogout();

  const handleSessionExpired = useCallback(async () => {
    await logout();
  }, [logout]);

  useSessionInactivityLogout({
    isAuthenticated: status === "authenticated",
    onSessionExpired: handleSessionExpired,
  });

  return null;
}
