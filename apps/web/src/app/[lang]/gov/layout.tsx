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

      <section className=" flex flex-col w-full max-w-7xl lg:w-[83vw] px-13 lg:px-0 ">
        <MainIndicators place="gov" />
        <MainTopicsSlider place="gov" />
      </section>
    </main>
  );
}
