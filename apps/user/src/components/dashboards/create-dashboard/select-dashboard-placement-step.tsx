"use client";

import { useGetAvailableSections } from "@/hooks";
import { CreateDashboardSchema, createDashboardSchema } from "@/schemas";
import { useDashboardStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { DashboardPlacementPicker } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectDashboardPlacementStep() {
  const { locale } = useI18n();
  const {
    appendToDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
    removeFromDashboardDraft,
  } = useDashboardStore();

  const { data, isPending } = useGetAvailableSections({});

  const { control, watch, setValue } = useForm<CreateDashboardSchema>({
    mode: "all",
    resolver: zodResolver(createDashboardSchema()),
  });

  const { addNewDashboard } = locale.user.dashboards;

  const entityId = watch("entity_id");

  useEffect(() => {
    if (dashboardDraft?.entity_id && !entityId) {
      appendToDashboardDraft({
        entity_id: dashboardDraft.entity_id,
      });
      setValue("entity_id", dashboardDraft.entity_id);
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityId]);

  return (
    <DashboardPlacementPicker
      control={control}
      name="entity_id"
      label={addNewDashboard.selectPlace}
      className="my-5"
      defaultValue={dashboardDraft?.entity_id}
      isPending={isPending}
      data={data}
      onChange={(value) => {
        if (value) {
          appendToDashboardDraft({
            entity_id: value as string,
          });
          setIsSafeToNavigate(true);
        } else {
          removeFromDashboardDraft("entity_id");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
