"use client";

import { DesktopTabs, MobileTabs } from "@/components";
import { cn } from "@workspace/ui";
import React from "react";

export function HeroTabs() {
  return (
    <section
      className={cn(
        "absolute w-full max-w-5xl mx-auto h-16 text-white",
        "left-1/2 -translate-x-1/2 bottom-0",
      )}
    >
      <DesktopTabs />
      <MobileTabs />
    </section>
  );
}
