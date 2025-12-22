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
import { LogIn } from "lucide-react";
import React from "react";

import "../../styles/header.css";

export function Header() {

  return (
    <HeaderWrapper>
      <Sidebar />

      <section className="flex items-center">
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
