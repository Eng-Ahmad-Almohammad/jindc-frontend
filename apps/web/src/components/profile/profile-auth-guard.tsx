"use client";

import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useSession } from "next-auth/react";
import React, { Fragment, ReactNode, useEffect } from "react";
import { ProfileLoadingSkeleton } from "./profile-loading-skeleton";

export function ProfileAuthGuard({ children }: { children: ReactNode }) {
  const { push } = useCustomRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
  }, [status, push]);

  if (status === "loading") {
    return <ProfileLoadingSkeleton />;
  }

  if (status === "unauthenticated") {
    return null;
  }

  return <Fragment>{children}</Fragment>;
}

