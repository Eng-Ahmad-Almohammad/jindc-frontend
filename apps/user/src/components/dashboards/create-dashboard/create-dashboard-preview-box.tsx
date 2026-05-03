"use client";

import { useDashboardStore } from "@/stores";
import { useI18n } from "@workspace/i18n";
import { PreviewBox } from "@workspace/ui";
import React, { useMemo } from "react";

export function CreateDashboardPreviewBox() {
  const { locale } = useI18n();
  const { dashboardDraft } = useDashboardStore();

  const addNewDashboard = locale.user.dashboards
    .addNewDashboard as typeof locale.user.dashboards.addNewDashboard & {
    selectedArabicDashboard: string;
    selectedEnglishDashboard: string;
    selectedDashboardTool: string;
    enteredFloreshUrlEn: string;
    enteredFloreshUrlAr: string;
    supersetTool: string;
    floreshTool: string;
  };

  const previewBoxes = useMemo(
    () => [
      {
        title: addNewDashboard.selectedDashboardTool,
        content: dashboardDraft?.dashboard_tool
          ? dashboardDraft.dashboard_tool === "superset"
            ? addNewDashboard.supersetTool
            : addNewDashboard.floreshTool
          : null,
      },
      {
        title: addNewDashboard.selectedArabicDashboard,
        content: dashboardDraft?.superset_dashboard_id_ar
          ? dashboardDraft?.superset_dashboard_title_ar
            ? `${dashboardDraft.superset_dashboard_title_ar} (${dashboardDraft.superset_dashboard_id_ar})`
            : dashboardDraft.superset_dashboard_id_ar
          : null,
      },
      {
        title: addNewDashboard.selectedEnglishDashboard,
        content: dashboardDraft?.superset_dashboard_id_en
          ? dashboardDraft?.superset_dashboard_title_en
            ? `${dashboardDraft.superset_dashboard_title_en} (${dashboardDraft.superset_dashboard_id_en})`
            : dashboardDraft.superset_dashboard_id_en
          : null,
      },
      {
        title: addNewDashboard.enteredFloreshUrlEn,
        content: dashboardDraft?.floresh_empeded_url_en?.trim() || null,
      },
      {
        title: addNewDashboard.enteredFloreshUrlAr,
        content: dashboardDraft?.floresh_empeded_url_ar?.trim() || null,
      },
      {
        title: addNewDashboard.selectedPlace,
        content:
          dashboardDraft?.section_name_en && dashboardDraft?.section_name_ar
            ? `${dashboardDraft.section_name_en} - ${dashboardDraft.section_name_ar}`
            : dashboardDraft?.section_name_en ||
              dashboardDraft?.section_name_ar ||
              dashboardDraft?.entity_id,
      },
      {
        title: addNewDashboard.enteredDashboardName,
        content:
          dashboardDraft?.name_en && dashboardDraft?.name_ar
            ? `${dashboardDraft?.name_en} - ${dashboardDraft?.name_ar}`
            : null,
      },
      {
        title: addNewDashboard.enteredDashboardDescription,
        content:
          dashboardDraft?.description_en && dashboardDraft?.description_ar
            ? `${dashboardDraft?.description_en} - ${dashboardDraft?.description_ar}`
            : dashboardDraft?.description_en ||
              dashboardDraft?.description_ar ||
              null,
      },
    ],
    [dashboardDraft, addNewDashboard],
  );

  return (
    <menu className="flex flex-col gap-x-6 gap-y-2 p-5">
      {previewBoxes?.map((box) => (
        <PreviewBox key={box.title} title={box.title} content={box.content} />
      ))}
    </menu>
  );
}
