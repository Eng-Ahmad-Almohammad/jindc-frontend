"use client";

import { LogoutButton } from "@/components";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { HeaderWrapper, LangSwitcher, ThemeSwitcher } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useMemo } from "react";

import { Notifications } from "./notifications";

export function Header() {
  const { user } = useAuthStore();
  const { status } = useSession();

  const userNameContent = useMemo(() => {
    if (status === "loading") {
      return (
        <div className="flex items-center gap-2 rounded-full bg-content1 px-3 py-1">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-4 w-24 rounded-lg" />
        </div>
      );
    }

    if (status !== "authenticated" || !user?.full_name) {
      return null;
    }

    return (
      <div className="flex max-w-[220px] items-center gap-2 rounded-full bg-content1 px-3 py-1">
        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground uppercase">
          {user.full_name.charAt(0)}
        </span>
        <span className="truncate text-sm font-medium">{user.full_name}</span>
      </div>
    );
  }, [status, user?.full_name]);

  return (
    <HeaderWrapper>
      <section className="flex w-full items-center gap-2">
        <span className="me-auto">{userNameContent}</span>

        <LangSwitcher />
        <ThemeSwitcher />
        <Notifications />
        <LogoutButton />
      </section>
    </HeaderWrapper>
  );
}
