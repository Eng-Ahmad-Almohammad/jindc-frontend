"use client";

import { BASE_BACKEND_API } from "@/constants";
import {
  useGetGovernorate,
  useGetKpis,
  useGovernoratePopulationCalculation,
} from "@/hooks";
import { useGetGovernorates } from "@/hooks";
import { useMapStore } from "@/stores";
import { Button, Card, Spinner } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { NumericClock, cn } from "@workspace/ui";
import { ArrowRightIcon, XIcon } from "lucide-react";
import React, { useMemo } from "react";

export function GovPopulationClock() {
  const { locale, lang, isRtl } = useI18n();

  const {
    selectedGovernorateId,
    setSelectedGovernorateId,
    toggleClearSelectedGovernorateTrigger,
  } = useMapStore();

  const { push } = useCustomRouter();

  const { data: governoratesData, isPending: isGovernoratesPending } =
    useGetGovernorates({
      BASE_BACKEND_API,
    });

  const govId = useMemo(() => {
    if (!governoratesData?.data || governoratesData?.data?.length === 0) {
      return "";
    }

    return (
      governoratesData?.data?.find(
        (governorate) => governorate.code === selectedGovernorateId,
      )?.id ?? ""
    );
  }, [governoratesData, selectedGovernorateId]);

  const { data: governorateDetails, isPending: isGovernoratePending } =
    useGetGovernorate({
      govId: govId,
      enabled: governoratesData?.data && governoratesData?.data?.length > 0,
    });

  const { data: kpis, isLoading: isKpisLoading } = useGetKpis({
    isDetailsKpi: true,
    params: {
      governorate_id: govId,
    },
  });

  const { populationClock } = locale.web.landingPage;

  // Calculate governorate population using exponential growth formula
  const governoratePopulation = useGovernoratePopulationCalculation(
    governorateDetails?.data ?? null,
  );

  if (
    !selectedGovernorateId ||
    selectedGovernorateId === "" ||
    selectedGovernorateId === "none"
  )
    return null;

  if (isGovernoratesPending || isGovernoratePending || isKpisLoading) {
    return (
      <Card
        shadow="lg"
        className="w-full flex flex-col gap-5 bg-white px-4 py-7 dark:bg-gray-8"
      >
        <Spinner size="lg" color="primary" className="m-auto" />
      </Card>
    );
  }

  return (
    <Card
      shadow="lg"
      className="w-full flex flex-col gap-5 bg-white px-4 py-7 dark:bg-gray-8"
    >
      <div className="w-full flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black-1 dark:text-gray-6">
          {localize({
            lang,
            object: governorateDetails?.data,
            key: "name",
          })}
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
        total={governoratePopulation}
        className="w-full mx-auto md:w-2/3"
      />

      <map className="w-full flex flex-col gap-4 px-7 my-5">
        {kpis?.data?.map((item) => (
          <div key={item?.id} className="flex items-center justify-between">
            <span className="text-lg font-bold text-black-1 dark:text-gray-6">
              {localize({
                lang,
                object: item,
                key: "name",
              }) ?? ""}
            </span>

            <span className="text-lg font-semibold text-black-1 dark:text-gray-6">
              {Number(item?.cached_value || 0)?.toFixed(2)}{" "}
              {localize({
                lang,
                object: item,
                key: "unit",
              }) ?? ""}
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
