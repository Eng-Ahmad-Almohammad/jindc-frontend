"use client";

import { useGetAvailableKpiPlacements } from "@/hooks";
import { CreateTrendingKPISchema, createTrendingKPISchema } from "@/schemas";
import { useTrendingKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { PlacementPicker } from "@workspace/ui";
import { Placement } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectTrendingKpiPlaceStep() {
  const { locale } = useI18n();

  const {
    trendingKpiDraft,
    appendToTrendingKpiDraft,
    setIsSafeToNavigate,
    removeFromTrendingKpiDraft,
  } = useTrendingKPIsStore();

  const { data, isPending } = useGetAvailableKpiPlacements({});

  const { control } = useForm<CreateTrendingKPISchema>({
    mode: "all",
    resolver: zodResolver(createTrendingKPISchema({ locale })),
    defaultValues: {
      placements: [],
    },
  });
  const { addNewKPI } = locale.user.kpis;

  useEffect(() => {
    if (trendingKpiDraft?.placements) {
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trendingKpiDraft]);

  return (
    <PlacementPicker
      control={control}
      name="placements"
      label={addNewKPI.selectPlacements}
      isPending={isPending}
      data={data}
      defaultValue={
        trendingKpiDraft?.placements?.map((placement) => ({
          id: placement.id || "",
          place: trendingKpiDraft?.place,
        })) || []
      }
      onChange={(value: Placement[]) => {
        if (value && value.length > 0) {
          appendToTrendingKpiDraft({
            placements: value,
          });
          setIsSafeToNavigate(true);
        } else {
          removeFromTrendingKpiDraft("placements");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
