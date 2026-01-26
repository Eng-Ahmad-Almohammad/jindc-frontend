"use client";

import { LogoutButton } from "@/components";
import { HeaderWrapper, LangSwitcher, ThemeSwitcher } from "@workspace/ui";
import React from "react";

export function Header() {
  return (
    <HeaderWrapper>
      <section className="flex items-center gap-2 ms-auto">
        <LangSwitcher />
        <ThemeSwitcher />
        <LogoutButton />
      </section>
    </HeaderWrapper>
  );
}
