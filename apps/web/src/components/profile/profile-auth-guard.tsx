"use client";

import { Spinner } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useSession } from "next-auth/react";
import React, { Fragment, ReactNode, useEffect } from "react";

export function ProfileAuthGuard({ children }: { children: ReactNode }) {
  const { push } = useCustomRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
  }, [status, push]);

  if (status === "loading") {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center">
        <Spinner size="lg" color="primary" />
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  return <Fragment>{children}</Fragment>;
}

