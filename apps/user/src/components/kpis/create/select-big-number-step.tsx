"use client";

import { useGetAvailableCharts } from "@/hooks";
import { createKPISchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { BigNumberPicker } from "@workspace/ui";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function SelectBigNumberStep() {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);
  const {
    appendToKpiDraft,
    kpiDraft,
    setIsSafeToNavigate,
    removeFromKpiDraft,
  } = useKPIsStore();

  const { data, isPending } = useGetAvailableCharts({
    chart_type: "big_number",
    page,
  });

  const { control, watch, setValue } = useForm({
    mode: "all",
    resolver: zodResolver(createKPISchema({ locale })),
  });

  const supersetChartId = watch("superset_chart_id");

  const { addNewKPI } = locale.user.kpis;

  useEffect(() => {
    if (kpiDraft?.superset_chart_id && !supersetChartId) {
      appendToKpiDraft({
        superset_chart_id: kpiDraft.superset_chart_id,
      });
      setValue("superset_chart_id", kpiDraft.superset_chart_id);
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supersetChartId]);

  return (
    <BigNumberPicker
      isPending={isPending}
      data={data}
      control={control}
      name="superset_chart_id"
      className="mt-5"
      label={addNewKPI.selectBigNumber}
      defaultValue={kpiDraft?.superset_chart_id}
      page={page}
      setPage={setPage}
      onChange={(value) => {
        if (value) {
          appendToKpiDraft({
            superset_chart_id: value as string,
            superset_chart_name:
              data?.data?.results?.find((chart) => chart.id === value)
                ?.slice_name || "",
          });
          setIsSafeToNavigate(true);
        } else {
          removeFromKpiDraft("superset_chart_id");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
