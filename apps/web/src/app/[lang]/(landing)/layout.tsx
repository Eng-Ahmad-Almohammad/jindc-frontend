import { Hero, MainIndicators, MainTopicsSlider } from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

import "../../../styles/landing-page.css";

export default async function RootLayout({
  children,
  map,
  topicsChart,
}: Readonly<
  LayoutCustomProps & {
    map: React.ReactNode;
    topicsChart: React.ReactNode;
  }
>) {
  return (
    <main className="w-full flex flex-col items-center">
      <Hero />

      <section className="w-full flex flex-col max-w-5xl p-4">
        <section className="w-full gap-4 min-h-130 py-6 grid md:grid-cols-[40%_auto]">
          {children}
          {map}
        </section>

        <MainIndicators />
        <MainTopicsSlider />
        {topicsChart}
      </section>
    </main>
  );
}
