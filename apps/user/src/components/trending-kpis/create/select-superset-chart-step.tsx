"use client";

import {
  useGetAvailableCharts,
  useGetAvailableTrendingKpiPlacements,
} from "@/hooks";
import { createTrendingKPISchema } from "@/schemas";
import { useTrendingKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { BigNumberPicker, PlacementPicker } from "@workspace/ui";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function SelectSupersetChartStep() {
  const { locale } = useI18n();
  const [chartPage, setChartPage] = useState(1);

  const {
    appendToTrendingKpiDraft,
    trendingKpiDraft,
    isSafeToNavigate,
    setIsSafeToNavigate,
    removeFromTrendingKpiDraft,
  } = useTrendingKPIsStore();

  const { data, isPending } = useGetAvailableCharts({
    chart_type: "big_number_with_trend",
    page: chartPage,
  });

  const { data: placementsData, isPending: placementsIsPending } =
    useGetAvailableTrendingKpiPlacements({
      place_type: trendingKpiDraft?.place,
      gov_code: trendingKpiDraft?.placements?.[0]?.gov_code,
    });

  const { control } = useForm({
    mode: "all",
    resolver: zodResolver(createTrendingKPISchema({ locale })),
    defaultValues: {
      topic_placements:
        trendingKpiDraft?.topic_placements?.map((placement) => ({
          id: placement.id || "",
          name: placement.name,
          place: "topic" as const,
        })) || [],
      section_placements: [],
    },
  });

  const { addNewKPI } = locale.user.kpis;

  const firstTopicPlacementId = trendingKpiDraft?.topic_placements?.[0]?.id;

  useEffect(() => {
    const hasSelectedPlacePlacement =
      trendingKpiDraft?.place === "gov"
        ? (trendingKpiDraft?.topic_placements?.length || 0) > 0
        : true;

    const nextSafe = Boolean(
      trendingKpiDraft?.superset_chart_id &&
      trendingKpiDraft?.superset_chart_name &&
      hasSelectedPlacePlacement,
    );

    if (nextSafe !== isSafeToNavigate) {
      setIsSafeToNavigate(nextSafe);
    }
  }, [
    trendingKpiDraft?.superset_chart_id,
    trendingKpiDraft?.superset_chart_name,
    trendingKpiDraft?.place,
    trendingKpiDraft?.topic_placements?.length,
    firstTopicPlacementId,
    isSafeToNavigate,
    setIsSafeToNavigate,
  ]);

  return (
    <section className="w-full flex flex-col gap-5">
      <BigNumberPicker
        isPending={isPending}
        data={data}
        control={control}
        name="superset_chart_id"
        className="mt-5"
        label={addNewKPI.selectBigNumber}
        defaultValue={trendingKpiDraft?.superset_chart_id}
        page={chartPage}
        setPage={setChartPage}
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

      {trendingKpiDraft?.place === "gov" && (
        <PlacementPicker
          control={control}
          name="topic_placements"
          isMultiple={false}
          label={addNewKPI.selectTopicPlacements}
          isPending={placementsIsPending}
          data={{
            success: placementsData?.success || false,
            data: {
              topics: placementsData?.data?.governorates?.[0]?.topics || [],
            },
          }}
          defaultValue={
            trendingKpiDraft?.topic_placements?.map((placement) => ({
              id: placement.id || "",
              name: placement.name,
              place: "topic" as const,
            })) || []
          }
          onChange={(value) => {
            if (value && value.length > 0) {
              appendToTrendingKpiDraft({
                topic_placements: value,
              });
            } else {
              removeFromTrendingKpiDraft("topic_placements");
            }
          }}
        />
      )}
    </section>
  );
}
