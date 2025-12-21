"use client";

import { Sidebar } from "@/components";
import { Button } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { HeaderWrapper, LangSwitcher, ThemeSwitcher } from "@workspace/ui";
import { LogIn } from "lucide-react";
import React from "react";

import "../../styles/header.css";

export function Header() {
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();

  return (
    <HeaderWrapper>
      <Sidebar />

      <section className="flex items-center gap-2">
        <Button
          variant="ghost"
          color="primary"
          endContent={<LogIn className="size-4" />}
          size="sm"
          isIconOnly={isSmallDevice}
        >
          <p className="hidden md:flex">{locale?.web?.header?.login}</p>
        </Button>

        <LangSwitcher />
        <ThemeSwitcher />
      </section>
    </HeaderWrapper>
  );
}
