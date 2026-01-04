import {
  JordanMap,
  LandingHero,
  MainIndicators,
  MainTopicsSlider,
} from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

import "../../../styles/landing-page.css";

export default async function RootLayout({
  children,
}: Readonly<LayoutCustomProps>) {
  return (
    <main className="w-full flex flex-col items-center">
      <LandingHero />

      <section className="w-full flex flex-col max-w-6xl p-4">
        <section className="w-full gap-4 min-h-130 py-6 grid md:grid-cols-[40%_auto]">
          {children}

          <section className="w-full flex justify-center items-center rounded-2xl p-3 bg-white dark:bg-gray-8">
            <JordanMap />
          </section>
        </section>

        <MainIndicators place="main" />
        <MainTopicsSlider />
      </section>
    </main>
  );
}
