import { IndicatorsCharts } from "@/components";
import React from "react";

export default async function Page() {
  return (
    <section className="w-full flex flex-col mt-4 mb-8 p-4">
      <IndicatorsCharts />
    </section>
  );
}
