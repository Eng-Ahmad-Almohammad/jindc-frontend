"use client";

import { Sidebar } from "@/components";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import {
  GrayScale,
  HeaderWrapper,
  LangSwitcher,
  Reset,
  ResizeFont,
  ThemeSwitcher,
} from "@workspace/ui";
import { Home, LogIn } from "lucide-react";
import React from "react";

import "../../styles/header.css";

export function Header() {
  const { push } = useCustomRouter();
  const { locale } = useI18n();

  return (
    <HeaderWrapper>
      <Sidebar />

      <section className="flex items-center gap-1">
        <Button
          variant="light"
          endContent={<Home className="size-4" />}
          size="sm"
          isIconOnly
          onPress={() => {
            push({ href: WebRoutes.HOME_PAGE });
          }}
        />
        <ThemeSwitcher />
        <ResizeFont />
        <GrayScale />
        <Reset />
        <LangSwitcher />

        <Button
          variant="ghost"
          color="primary"
          endContent={<LogIn className="size-4" />}
          size="sm"
          onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
        >
          <span className="hidden md:inline">{locale.web.header.login}</span>
        </Button>
      </section>
    </HeaderWrapper>
  );
}
