"use client";

import { cn } from "@workspace/ui";
import React from "react";

export function HeroTabs() {
  return (
    <section
      className={cn(
        "absolute flex w-full max-w-5xl mx-auto h-16 bg-gray-3",
        "left-1/2 -translate-x-1/2 bottom-0",
      )}
    >
      HeroTabs Component
    </section>
  );
}
