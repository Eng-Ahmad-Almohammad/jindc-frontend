"use client";

import { useGetAvailableDashboards } from "@/hooks";
import { createDashboardSchema } from "@/schemas";
import { useDashboardStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CustomPaginatedResponse } from "@workspace/api";
import { AvailableDashboard } from "@workspace/types";
import { DashboardPicker, PaginationComponent } from "@workspace/ui";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

function getAvailableDashboardList(
  payload: CustomPaginatedResponse<AvailableDashboard> | undefined,
): AvailableDashboard[] {
  const raw = payload?.data as
    | AvailableDashboard[]
    | { results?: AvailableDashboard[] }
    | undefined;
  if (Array.isArray(raw)) return raw;
  return raw?.results ?? [];
}

export function SelectDashboardStep() {
  const { locale } = useI18n();
  const hasAppliedDraftRef = useRef(false);
  const [page, setPage] = useState(1);

  const {
    appendToDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
    removeFromDashboardDraft,
  } = useDashboardStore();

  const { data, isPending } = useGetAvailableDashboards({ page });

  const draftIdAr = dashboardDraft?.superset_dashboard_id_ar;
  const draftIdEn = dashboardDraft?.superset_dashboard_id_en;
  const selectedTool = dashboardDraft?.dashboard_tool;

  const { control, watch, setValue } = useForm({
    mode: "all",
    resolver: zodResolver(createDashboardSchema({ locale })),
    defaultValues: {
      superset_dashboard_id_ar: "",
      superset_dashboard_id_en: "",
    },
  });

  const supersetDashboardIdAr = watch("superset_dashboard_id_ar");
  const supersetDashboardIdEn = watch("superset_dashboard_id_en");

  const addNewDashboard = locale.user.dashboards
    .addNewDashboard as typeof locale.user.dashboards.addNewDashboard & {
    selectArabicDashboard: string;
    selectEnglishDashboard: string;
  };

  useEffect(() => {
    if (!hasAppliedDraftRef.current && (draftIdAr || draftIdEn)) {
      hasAppliedDraftRef.current = true;
      if (draftIdAr) setValue("superset_dashboard_id_ar", draftIdAr);
      if (draftIdEn) setValue("superset_dashboard_id_en", draftIdEn);
    }
  }, [draftIdAr, draftIdEn, setValue]);

  useEffect(() => {
    if (selectedTool && selectedTool !== "superset") {
      setIsSafeToNavigate(false);
      return;
    }

    const hasBothDashboards = Boolean(
      supersetDashboardIdAr && supersetDashboardIdEn,
    );
    setIsSafeToNavigate(hasBothDashboards);
  }, [
    supersetDashboardIdAr,
    supersetDashboardIdEn,
    selectedTool,
    setIsSafeToNavigate,
  ]);

  return (
    <section className="mt-5 flex flex-col gap-5">
      <DashboardPicker
        control={control}
        name="superset_dashboard_id_ar"
        label={addNewDashboard.selectArabicDashboard}
        defaultValue={dashboardDraft?.superset_dashboard_id_ar}
        isPending={isPending}
        data={data}
        page={page}
        setPage={setPage}
        showPagination={false}
        onChange={(value) => {
          if (value) {
            const dashboard = getAvailableDashboardList(data).find(
              (d) => String(d?.id) === String(value),
            );
            appendToDashboardDraft({
              superset_dashboard_id_ar: String(value),
              superset_dashboard_title_ar: dashboard?.dashboard_title,
            });
          } else {
            removeFromDashboardDraft("superset_dashboard_id_ar");
            removeFromDashboardDraft("superset_dashboard_title_ar");
          }
        }}
      />

      <DashboardPicker
        control={control}
        name="superset_dashboard_id_en"
        label={addNewDashboard.selectEnglishDashboard}
        defaultValue={dashboardDraft?.superset_dashboard_id_en}
        isPending={isPending}
        data={data}
        page={page}
        setPage={setPage}
        showPagination={false}
        onChange={(value) => {
          if (value) {
            const dashboard = getAvailableDashboardList(data).find(
              (d) => String(d?.id) === String(value),
            );
            appendToDashboardDraft({
              superset_dashboard_id_en: String(value),
              superset_dashboard_title_en: dashboard?.dashboard_title,
            });
          } else {
            removeFromDashboardDraft("superset_dashboard_id_en");
            removeFromDashboardDraft("superset_dashboard_title_en");
          }
        }}
      />

      <PaginationComponent
        totalRecords={data?.count ?? 0}
        page={page}
        pageSize={paginationLimit.dashboards}
        setPage={setPage}
      />
    </section>
  );
}
