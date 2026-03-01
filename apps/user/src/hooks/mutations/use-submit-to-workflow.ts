"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useSubmitToWorkflow() {
  const { lang } = useI18n();

  const endpointMapping = {
    topic: BackendEndpoints.SUBMIT_TOPIC_TO_WORKFLOW,
    section: BackendEndpoints.SUBMIT_SECTION_TO_WORKFLOW,
    folder: BackendEndpoints.SUBMIT_FOLDER_TO_WORKFLOW,
    kpi: BackendEndpoints.SUBMIT_KPI_TO_WORKFLOW,
    trendingKpi: BackendEndpoints.SUBMIT_TRENDING_KPI_TO_WORKFLOW,
    dashboard: BackendEndpoints.SUBMIT_DASHBOARD_TO_WORKFLOW,
    dataset: BackendEndpoints.SUBMIT_DATASET_TO_WORKFLOW,
  };

  return useMutation({
    mutationFn: async ({
      resourceType,
      resourceId,
    }: {
      resourceType:
        | "topic"
        | "section"
        | "folder"
        | "kpi"
        | "trendingKpi"
        | "dashboard"
        | "dataset";
      resourceId: string;
    }): Promise<CustomResponse<unknown>> => {
      const endpoint = endpointMapping[resourceType];

      const response = await apiPost<CustomResponse<unknown>, unknown>({
        baseUrl: BASE_BACKEND_API,
        endpoint,
        lang,
        endpointReplacements: {
          TOPIC_ID: resourceId,
          SECTION_ID: resourceId,
          FOLDER_ID: resourceId,
          TRENDING_KPI_ID: resourceId,
          KPI_ID: resourceId,
          DASHBOARD_ID: resourceId,
          DATASET_ID: resourceId,
        },
      });

      return response;
    },
  });
}
