"use client";

import {
  useGetAvailableCharts,
  useGetAvailableTrendingKpiPlacements,
} from "@/hooks";
import { CreateTrendingKPISchema, createTrendingKPISchema } from "@/schemas";
import { useTrendingKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { BigNumberPicker, PlacementPicker } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectSupersetChartStep() {
  const { locale } = useI18n();

  const {
    appendToTrendingKpiDraft,
    trendingKpiDraft,
    setIsSafeToNavigate,
    removeFromTrendingKpiDraft,
  } = useTrendingKPIsStore();

  const { data, isPending } = useGetAvailableCharts({
    chart_type: "big_number_with_trend",
  });

  const { data: placementsData, isPending: placementsIsPending } =
    useGetAvailableTrendingKpiPlacements({
      place_type: trendingKpiDraft?.place,
    });

  const { control, watch } = useForm<CreateTrendingKPISchema>({
    mode: "all",
    resolver: zodResolver(createTrendingKPISchema({ locale })),
    defaultValues: {
      section_placements: [],
    },
  });

  const supersetChartId = watch("superset_chart_id");
  const supersetChartName = watch("superset_chart_name");
  const sectionPlacements = watch("section_placements");

  const { addNewKPI } = locale.user.kpis;

  useEffect(() => {
    if (
      trendingKpiDraft?.superset_chart_id &&
      trendingKpiDraft?.superset_chart_name &&
      (trendingKpiDraft?.place === "topic"
        ? trendingKpiDraft?.section_placements?.length &&
          trendingKpiDraft?.section_placements?.length > 0
        : true)
    ) {
      setIsSafeToNavigate(true);
    } else {
      setIsSafeToNavigate(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supersetChartId, supersetChartName, sectionPlacements]);

  return (
    <section className="w-full flex flex-col gap-5">
      <BigNumberPicker<CreateTrendingKPISchema>
        isPending={isPending}
        data={data}
        control={control}
        name="superset_chart_id"
        className="mt-5"
        label={addNewKPI.selectBigNumber}
        defaultValue={trendingKpiDraft?.superset_chart_id}
        onChange={(value) => {
          if (value) {
            appendToTrendingKpiDraft({
              superset_chart_id: value as string,
              superset_chart_name:
                data?.data?.results?.find((chart) => chart.id === value)
                  ?.slice_name || "",
            });
          } else {
            removeFromTrendingKpiDraft("superset_chart_id");
          }
        }}
      />

      {trendingKpiDraft?.place === "topic" && (
        <PlacementPicker<CreateTrendingKPISchema>
          control={control}
          name="section_placements"
          label={addNewKPI.selectSectionPlacements}
          isPending={placementsIsPending}
          data={{
            success: placementsData?.success || false,
            data: {
              sections: placementsData?.data?.topics?.[0]?.sections || [],
            },
          }}
          onChange={(value) => {
            if (value && value.length > 0) {
              appendToTrendingKpiDraft({
                section_placements: value,
              });
            } else {
              removeFromTrendingKpiDraft("section_placements");
            }
          }}
        />
      )}
    </section>
  );
}
