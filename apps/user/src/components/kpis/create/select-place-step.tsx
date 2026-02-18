"use client";

import { useGetAvailableKpiPlacements } from "@/hooks";
import { CreateKPISchema, createKPISchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { PlacementPicker } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectPlaceStep() {
  const { locale } = useI18n();
  const {
    kpiDraft,
    appendToKpiDraft,
    setIsSafeToNavigate,
    removeFromKpiDraft,
  } = useKPIsStore();

  const { data, isPending } = useGetAvailableKpiPlacements({});

  const { control } = useForm<CreateKPISchema>({
    mode: "all",
    resolver: zodResolver(createKPISchema({ locale })),
    defaultValues: {
      placements: [],
    },
  });

  const { addNewKPI } = locale.user.kpis;

  useEffect(() => {
    if (kpiDraft?.placements) {
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kpiDraft]);

  return (
    <PlacementPicker<CreateKPISchema>
      control={control}
      name="placements"
      label={addNewKPI.selectPlacements}
      isPending={isPending}
      data={data}
      defaultValue={
        kpiDraft?.placements?.map((placement) => ({
          id: placement.id || "",
          place: placement.place,
        })) || []
      }
      onChange={(value) => {
        if (value && value.length > 0) {
          appendToKpiDraft({
            placements: value,
          });
          setIsSafeToNavigate(true);
        } else {
          removeFromKpiDraft("placements");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
