"use client";

import { Sidebar } from "@/components";
import { Button, Skeleton, Tooltip } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import {
  FontResizer,
  GrayScale,
  HeaderWrapper,
  LangSwitcher,
  Reset,
  ThemeSwitcher,
} from "@workspace/ui";
import { Home, LogIn } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { useMemo } from "react";

import "../../styles/header.css";

export function Header() {
  const { push } = useCustomRouter();
  const { locale } = useI18n();
  const { tooltips: headerTooltips } = locale.web.header;
  const { data: session, status } = useSession();

  const userNameContent = useMemo(() => {
    if (status === "loading") {
      return (
        <div className="flex items-center gap-2 rounded-full bg-content1 px-3 py-1">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-4 w-24 rounded-lg" />
        </div>
      );
    }

    const fullName = session?.user?.full_name;

    if (status !== "authenticated" || !fullName) {
      return null;
    }

    return (
      <div
        className="flex max-w-[220px] items-center cursor-pointer gap-2 rounded-full bg-content1 px-3 py-1"
        onClick={() => {
          push({ href: WebRoutes.PROFILE_DETAILS_PAGE });
        }}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground uppercase">
          {fullName.charAt(0)}
        </span>
        <span className="truncate text-sm font-medium">{fullName}</span>
      </div>
    );
  }, [session?.user?.full_name, status, push]);

  return (
    <HeaderWrapper>
      <Sidebar />

      <section className="flex w-full items-center gap-2">
        <span className="me-auto">{userNameContent}</span>

        <Tooltip content={headerTooltips.home}>
          <Button
            variant="light"
            endContent={<Home className="size-4" />}
            size="sm"
            isIconOnly
            onPress={() => {
              push({ href: WebRoutes.HOME_PAGE });
            }}
          />
        </Tooltip>
        <ThemeSwitcher />
        <FontResizer />
        <GrayScale />
        <Reset />
        <LangSwitcher />
        {status === "unauthenticated" && (
          <Button
            variant="ghost"
            color="primary"
            endContent={<LogIn className="size-4" />}
            size="sm"
            onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
          >
            <span className="hidden md:inline">{locale.web.header.login}</span>
          </Button>
        )}
      </section>
    </HeaderWrapper>
  );
}
