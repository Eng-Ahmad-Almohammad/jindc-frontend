import { LandingHero, MainIndicators, MainTopicsSlider } from "@/components";
import React from "react";

import "../../../styles/landing-page.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="w-full flex flex-col items-center">
      <LandingHero />

      <section className="flex flex-col w-full lg:w-[83vw] px-13 lg:px-0 max-w-7xl">
        {children}

        <MainIndicators place="main" />
        <MainTopicsSlider />
      </section>
    </main>
  );
}
