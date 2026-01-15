"use client";

import { GOVERNORATE } from "@/constants";
import {
  useGovernoratePopulationCalculation,
  usePopulationCalculation,
} from "@/hooks";
import { useMapStore } from "@/stores";
import { CityCode } from "@/types";
import { Button, Card } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { NumericClock, cn } from "@workspace/ui";
import { ArrowRightIcon, XIcon } from "lucide-react";
import React, { useState } from "react";

export function GovPopulationClock() {
  const { locale, lang, isRtl } = useI18n();
  const {
    selectedGovernorateId,
    setSelectedGovernorateId,
    toggleClearSelectedGovernorateTrigger,
  } = useMapStore();
  const [selectedDate] = useState(new Date());
  const { totalPopulation } = usePopulationCalculation(selectedDate);
  const { push } = useCustomRouter();
  const { populationClock } = locale.web.landingPage;

  // Get governorate data if cityId is provided
  const governorateData = selectedGovernorateId
    ? (GOVERNORATE[selectedGovernorateId as CityCode] ?? null)
    : null;
  console.log("governorateDataGOV", governorateData);
  // Calculate governorate population using exponential growth formula
  const governoratePopulation = useGovernoratePopulationCalculation(
    governorateData ?? null,
  );

  // Use governorate population if cityId is provided, otherwise use global totalPopulation
  const displayPopulation = selectedGovernorateId
    ? governoratePopulation
    : totalPopulation;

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

  if (
    !selectedGovernorateId ||
    selectedGovernorateId === "" ||
    selectedGovernorateId === "none"
  )
    return null;

  return (
    <Card
      shadow="lg"
      className="w-full flex flex-col gap-5 bg-white px-4 py-7 dark:bg-gray-8"
    >
      <div className="w-full flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black-1 dark:text-gray-6">
          {GOVERNORATE[selectedGovernorateId as CityCode][lang]}
        </h2>

        <Button
          size="sm"
          className="w-fit"
          variant="light"
          isIconOnly
          startContent={<XIcon className="size-6" />}
          onPress={() => {
            setSelectedGovernorateId("");
            toggleClearSelectedGovernorateTrigger();
          }}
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
          push({
            href: WebRoutes.GOV_PAGE.replace(
              "GOV_ID",
              selectedGovernorateId as string,
            ),
          })
        }
      >
        {populationClock?.populationData?.goToDetailedData}
      </Button>
    </Card>
  );
}
