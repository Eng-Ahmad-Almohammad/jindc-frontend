"use client";

import { GenderChart } from "@/components";
import { GOVERNORATE } from "@/constants";
import {
  useGenderChartHelper,
  useGovernoratePopulationCalculation,
  usePopulationCalculation,
} from "@/hooks";
import { CityCode } from "@/types";
import { Button, Divider } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { DateController, NumericClock, cn } from "@workspace/ui";
import { ArrowRightIcon, XIcon } from "lucide-react";
import React, { useState } from "react";

export function PopulationClock({ cityId }: { cityId?: string }) {
  const { locale, lang, isRtl } = useI18n();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { chartData } = useGenderChartHelper({ selectedDate });
  const { push } = useCustomRouter();
  const { totalPopulation } = usePopulationCalculation(selectedDate);

  const { populationClock } = locale.web.landingPage;

  // Governorate data - defined before use
  const GOVERNORATE_DATA: Record<
    string,
    {
      // Population growth data
      growthRate: number; // D6: معدل النمو (e.g., 0.019)
      populationEndOf2024: number; // D7: عدد السكان نهاية 2024 (e.g., 4,920,081)
      // Governorate statistics
      area: number; // Area in km²
      population: number; // Current population
      density: number; // Population density (people/km²)
      unemploymentRate: number; // Unemployment rate percentage
      water: number; // Water supply share (liters per day)
    }
  > = {
    "JO-MN": {
      // Ma'an (معان)
      growthRate: 0.019,
      populationEndOf2024: 194516,
      area: 32832,
      population: 191100,
      density: 5.8,
      unemploymentRate: 23.5,
      water: 222.2,
    },
    "JO-KA": {
      // Karak (الكرك)
      growthRate: 0.019,
      populationEndOf2024: 388691,
      area: 3495,
      population: 381900,
      density: 109.3,
      unemploymentRate: 20.7,
      water: 157.8,
    },
    "JO-MD": {
      // Madaba (مادبا)
      growthRate: 0.019,
      populationEndOf2024: 232259,
      area: 940,
      population: 228200,
      density: 242.8,
      unemploymentRate: 21,
      water: 134.5,
    },
    "JO-BA": {
      // Balqa (البلقاء)
      growthRate: 0.019,
      populationEndOf2024: 603670,
      area: 1120,
      population: 593200,
      density: 529.5,
      unemploymentRate: 23.3,
      water: 242.5,
    },
    "JO-JA": {
      // Jerash (جرش)
      growthRate: 0.019,
      populationEndOf2024: 291035,
      area: 410,
      population: 286000,
      density: 697.9,
      unemploymentRate: 22.1,
      water: 84.3,
    },
    "JO-AJ": {
      // Ajloun (عجلون)
      growthRate: 0.019,
      populationEndOf2024: 216230,
      area: 420,
      population: 212500,
      density: 506.4,
      unemploymentRate: 21.4,
      water: 85.1,
    },
    "JO-IR": {
      // Irbid (إربد)
      growthRate: 0.019,
      populationEndOf2024: 2173212,
      area: 1572,
      population: 2135400,
      density: 1358.6,
      unemploymentRate: 23.8,
      water: 77.6,
    },
    "JO-MA": {
      // Mafraq (المفرق)
      growthRate: 0.019,
      populationEndOf2024: 675178,
      area: 26551,
      population: 663400,
      density: 25,
      unemploymentRate: 24.3,
      water: 150.3,
    },
    "JO-AT": {
      // Tafilah (الطفيلة)
      growthRate: 0.019,
      populationEndOf2024: 118233,
      area: 2210,
      population: 116200,
      density: 52.6,
      unemploymentRate: 23.3,
      water: 202.8,
    },
    "JO-AQ": {
      // Aqaba (العقبة)
      growthRate: 0.023,
      populationEndOf2024: 245205,
      area: 6905,
      population: 227000,
      density: 32.9,
      unemploymentRate: 18.5,
      water: 302.9,
    },
    "JO-AM": {
      // Amman (عمان)
      growthRate: 0.019,
      populationEndOf2024: 4920081,
      area: 7579,
      population: 4834500,
      density: 637.9,
      unemploymentRate: 21.2,
      water: 125.4,
    },
    "JO-AZ": {
      // Zarqa (الزرقاء)
      growthRate: 0.019,
      populationEndOf2024: 1675724,
      area: 4761,
      population: 1646600,
      density: 345.8,
      unemploymentRate: 21.1,
      water: 103,
    },
  };

  // Get governorate data if cityId is provided
  const governorateData = cityId ? (GOVERNORATE_DATA[cityId] ?? null) : null;

  // Calculate governorate population using exponential growth formula
  const governoratePopulation = useGovernoratePopulationCalculation(
    governorateData ?? null,
  );

  // Use governorate population if cityId is provided, otherwise use global totalPopulation
  const displayPopulation = cityId ? governoratePopulation : totalPopulation;

  const populationData: {
    label: string;
    value: number;
    unit?: string;
  }[] = [
    {
      label: populationClock?.populationData?.space,
      value: governorateData?.area || 0,
      unit: populationClock?.populationData?.units?.km2,
    },
    {
      label: populationClock?.populationData?.actualPopulation,
      value: governorateData?.population || 0,
    },
    {
      label: populationClock?.populationData?.populationDensity,
      value: governorateData?.density || 0,
      unit: populationClock?.populationData?.units?.peoplePerKm2,
    },
    {
      label: populationClock?.populationData?.unemploymentRate,
      value: governorateData?.unemploymentRate || 0,
      unit: populationClock?.populationData?.units?.percent,
    },
    {
      label: populationClock?.populationData?.waterSupplyShare,
      value: governorateData?.water || 0,
      unit: populationClock?.populationData?.units?.literPerDay,
    },
  ];

  if (cityId)
    return (
      <section className="w-full flex flex-col gap-5 bg-white rounded-2xl px-4 py-7 dark:bg-gray-8">
        <div className="w-full flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black-1 dark:text-gray-6">
            {GOVERNORATE[cityId as CityCode][lang]}
          </h2>

          <Button
            size="sm"
            className="w-fit"
            variant="light"
            isIconOnly
            startContent={<XIcon className="size-6" />}
            onPress={() => push({ href: WebRoutes.HOME_PAGE })}
          />
        </div>

        <h2 className="text-lg font-bold text-black-1 dark:text-gray-6">
          {populationClock?.title}
        </h2>

        <NumericClock
          total={displayPopulation}
          className="w-full mx-auto md:w-2/3"
        />

        <map className="w-full flex flex-col gap-4 px-7">
          {populationData?.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-lg font-bold text-black-1 dark:text-gray-6">
                {item.label}
              </span>

              <span className="text-lg font-semibold text-black-1 dark:text-gray-6">
                {item.value} {item.unit}
              </span>
            </div>
          ))}
        </map>

        <Button
          variant="bordered"
          radius="sm"
          className="w-fit mx-auto text-lg mt-5"
          endContent={
            <ArrowRightIcon className={cn("size-5", isRtl && "rotate-180")} />
          }
          onPress={() =>
            push({ href: WebRoutes.GOV_PAGE.replace("GOV_ID", cityId) })
          }
        >
          {populationClock?.populationData?.goToDetailedData}
        </Button>
      </section>
    );

  return (
    <section
      className="w-full flex flex-col gap-3 bg-white rounded-2xl px-4 py-5 dark:bg-gray-8"
      style={{
        boxShadow: "0 0px 24px 9px rgba(0, 0, 0, 0.1)",
      }}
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
    </section>
  );
}
