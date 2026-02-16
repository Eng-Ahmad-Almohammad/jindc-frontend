"use client";

import { getCookieAction } from "@/actions";
import { useLogout } from "@/hooks/helpers";
import { Spinner } from "@heroui/react";
import { PreservedKeys } from "@workspace/constants";
import { useSession } from "next-auth/react";
import { redirect, usePathname } from "next/navigation";
import React, { Fragment, ReactNode, useEffect } from "react";

export function AuthGuard({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const { mutateAsync: logout } = useLogout();
  const pathname = usePathname();

  useEffect(() => {
    (async () => {
      if (pathname?.includes("auth")) return;

      const accessToken = await getCookieAction({
        key: PreservedKeys.ACCESS_TOKEN,
      });

      if (status === "unauthenticated" || !accessToken) {
        await logout();
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (
    (status === "loading" || status === "unauthenticated") &&
    !pathname?.includes("auth")
  ) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Spinner size="lg" color="primary" className="m-auto" />
      </div>
    );
  }

  if (status === "unauthenticated" && !pathname?.includes("auth")) {
    return redirect("/auth/login");
  }

  return <Fragment>{children}</Fragment>;
}
