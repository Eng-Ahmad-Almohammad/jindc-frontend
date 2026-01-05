import { LandingHero, MainIndicators, MainTopicsSlider } from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

import "../../../styles/landing-page.css";

export default async function RootLayout({
  children,
}: Readonly<LayoutCustomProps>) {
  return (
    <main className="w-full flex flex-col items-center">
      <LandingHero />

      {children}

      <section className="w-full flex flex-col max-w-7xl p-4">
        <MainIndicators place="gov" />
        <MainTopicsSlider place="gov" />
      </section>
    </main>
  );
}
