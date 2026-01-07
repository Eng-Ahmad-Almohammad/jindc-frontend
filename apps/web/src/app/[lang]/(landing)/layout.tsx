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
    <main className="w-full flex flex-col  items-center">
      <LandingHero />

      <section className="flex flex-col w-full lg:w-[83vw] px-13 lg:px-0 max-w-7xl">
        <section className="w-full gap-4 h-fit  py-6 grid md:grid-cols-[40%_auto]">
          {children}

          <section
            className="w-full flex justify-center items-center rounded-2xl p-3 bg-white dark:bg-gray-8"
            style={{
              boxShadow: "0 0px 24px 9px rgba(0, 0, 0, 0.1)",
            }}
          >
            <JordanMap />
          </section>
        </section>

        <MainIndicators place="main" />
        <MainTopicsSlider />
      </section>
    </main>
  );
}
