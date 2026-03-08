"use client";

import { Skeleton } from "@heroui/react";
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
      <div className="flex w-full flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-48 rounded" />
          <div className="mt-2 flex flex-col gap-1">
            <Skeleton className="h-8 w-56 rounded" />
            <Skeleton className="h-4 w-72 rounded" />
          </div>
        </div>
        <Skeleton className="h-px w-full rounded" />
        <div className="my-3 flex gap-4 border-b border-default-300">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-28 rounded" />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-large" />
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  return <Fragment>{children}</Fragment>;
}

