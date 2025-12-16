"use client";

import { HeroTabs } from "@/components";
import Image from "next/image";
import React from "react";

export function Hero() {
  return (
    <section className="relative w-full flex flex-col h-60">
      <Image
        src="/images/landing-page-hero.png"
        alt="Landing page hero"
        fill
        className="object-cover"
      />

      <HeroTabs />
    </section>
  );
}
