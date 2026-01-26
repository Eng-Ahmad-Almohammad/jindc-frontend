"use client";

import { HeaderWrapper, LangSwitcher, ThemeSwitcher } from "@workspace/ui";
import React from "react";

export function Header() {
  return (
    <HeaderWrapper>
      {/* <Sidebar /> */}

      <section className="flex items-center gap-2 ms-auto">
        <LangSwitcher />
        <ThemeSwitcher />
      </section>
    </HeaderWrapper>
  );
}
