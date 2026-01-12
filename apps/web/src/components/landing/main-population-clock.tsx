"use client";

import { GenderChart } from "@/components";
import { useGenderChartHelper, usePopulationCalculation } from "@/hooks";
import { useMapStore } from "@/stores";
import { Card, Divider } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { DateController, NumericClock } from "@workspace/ui";
import React, { useState } from "react";

export function MainPopulationClock() {
  const { locale, lang } = useI18n();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { chartData } = useGenderChartHelper({ selectedDate });
  const { totalPopulation } = usePopulationCalculation(selectedDate);
  const { selectedGovernorateId } = useMapStore();

  const { populationClock } = locale.web.landingPage;

  if (selectedGovernorateId && selectedGovernorateId !== "none") return null;

  return (
    <Card
      shadow="lg"
      className="w-full flex flex-col gap-3 bg-white px-4 py-5 dark:bg-gray-8"
    >
      <h2 className="text-2xl font-bold text-black-1 dark:text-gray-6">
        {populationClock?.title}
      </h2>

      <section className="w-full flex flex-col gap-4 px-10">
        <NumericClock total={totalPopulation} className="" />
        <GenderChart data={chartData} className="w-full mx-auto" />

        <Divider />

        <DateController
          lang={lang}
          currentDate={selectedDate}
          setCurrentDate={setSelectedDate}
          className="justify-around px-5 "
        />
      </section>
    </Card>
  );
}
