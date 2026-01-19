"use client";

import { Sidebar } from "@/components";
import { Button } from "@heroui/react";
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
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";

export function Header() {
  const { push } = useCustomRouter();
  return (
    <HeaderWrapper>
      <Sidebar />

      <section className="flex items-center">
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
          variant="light"
          endContent={<LogIn className="size-4" />}
          size="sm"
          isIconOnly
        >
          {/* <p className="hidden md:flex">{locale?.web?.header?.login}</p> */}
        </Button>
       
      </section>
    </HeaderWrapper>
  );
}
