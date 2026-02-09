"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CreateKPISchema, createKPISchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { BigNumberPicker } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectBigNumberStep() {
  const { locale } = useI18n();
  const {
    appendToKpiDraft,
    kpiDraft,
    setIsSafeToNavigate,
    removeFromKpiDraft,
  } = useKPIsStore();

  const { control, watch, setValue } = useForm<CreateKPISchema>({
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
    <BigNumberPicker<CreateKPISchema>
      control={control}
      name="superset_chart_id"
      className="mt-5"
      BASE_BACKEND_API={BASE_BACKEND_API}
      label={addNewKPI.selectBigNumber}
      defaultValue={kpiDraft?.superset_chart_id}
      onChange={(value) => {
        if (value) {
          appendToKpiDraft({
            superset_chart_id: value as string,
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
