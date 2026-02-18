"use client";

import { useGetAvailableDashboards } from "@/hooks";
import { CreateDashboardSchema, createDashboardSchema } from "@/schemas";
import { useDashboardStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { DashboardPicker } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectDashboardStep() {
  const { locale } = useI18n();
  const {
    appendToDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
    removeFromDashboardDraft,
  } = useDashboardStore();

  const { data, isPending } = useGetAvailableDashboards();

  const { control, watch, setValue } = useForm<CreateDashboardSchema>({
    mode: "all",
    resolver: zodResolver(createDashboardSchema()),
  });

  const supersetDashboardId = watch("superset_dashboard_id");

  const { addNewDashboard } = locale.user.dashboards;

  useEffect(() => {
    if (dashboardDraft?.superset_dashboard_id && !supersetDashboardId) {
      appendToDashboardDraft({
        superset_dashboard_id: dashboardDraft.superset_dashboard_id,
      });
      setValue("superset_dashboard_id", dashboardDraft.superset_dashboard_id);
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supersetDashboardId]);

  return (
    <DashboardPicker<CreateDashboardSchema>
      control={control}
      name="superset_dashboard_id"
      className="mt-5"
      label={addNewDashboard.selectDashboard}
      defaultValue={dashboardDraft?.superset_dashboard_id}
      isPending={isPending}
      data={data}
      onChange={(value) => {
        if (value) {
          appendToDashboardDraft({
            superset_dashboard_id: value as string,
          });
          setIsSafeToNavigate(true);
        } else {
          removeFromDashboardDraft("superset_dashboard_id");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
