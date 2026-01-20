"use client";

import { DesktopTabs, MobileTabs } from "@/components";
import { ZIndexLayer } from "@workspace/constants";
import { cn } from "@workspace/ui";
import React from "react";

export function HeroTabs() {
  return (
    <section
      className={cn(
        "absolute w-full  max-w-7xl mx-auto h-16 text-white",
        "left-1/2 -translate-x-1/2 bottom-0",
      )}
      style={{ zIndex: ZIndexLayer.LAYER_2 }}
    >
      <DesktopTabs />
      <MobileTabs />
    </section>
  );
}
