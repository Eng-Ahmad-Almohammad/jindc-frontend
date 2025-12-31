"use client";

import { GenderChart } from "@/components";
import { cityNameMapping } from "@/constants";
import { useGenderChartHelper } from "@/hooks";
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

  const { populationClock } = locale.web.landingPage;

  const populationData: {
    label: string;
    value: number;
    unit?: string;
  }[] = [
    {
      label: populationClock?.populationData?.space,
      value: 11832,
      unit: populationClock?.populationData?.units?.km2,
    },
    {
      label: populationClock?.populationData?.actualPopulation,
      value: 601297,
    },
    {
      label: populationClock?.populationData?.populationDensity,
      value: 11832,
      unit: populationClock?.populationData?.units?.peoplePerKm2,
    },
    {
      label: populationClock?.populationData?.unemploymentRate,
      value: 11832,
      unit: populationClock?.populationData?.units?.percent,
    },
    {
      label: populationClock?.populationData?.waterSupplyShare,
      value: 11832,
      unit: populationClock?.populationData?.units?.literPerDay,
    },
  ];

  if (cityId)
    return (
      <section className="w-full flex flex-col gap-5 bg-white rounded-2xl px-4 py-7 dark:bg-gray-8">
        <div className="w-full flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black-1 dark:text-gray-6">
            {cityNameMapping[cityId as CityCode][lang]}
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

        <NumericClock total={27396711} className="w-full mx-auto md:w-2/3" />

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
    <section className="w-full flex flex-col gap-3 bg-white rounded-2xl px-4 py-7 justify-between dark:bg-gray-8">
      <h2 className="text-xl font-bold text-black-1 dark:text-gray-6">
        {populationClock?.title}
      </h2>

      <section className="w-full flex flex-col gap-5 px-16">
        <NumericClock total={27396711} className="" />
        <GenderChart data={chartData} className="w-11/12" />

        <Divider />

        <DateController
          lang={lang}
          currentDate={selectedDate}
          setCurrentDate={setSelectedDate}
          className="justify-around px-5 mt-5"
        />
      </section>
    </section>
  );
}
