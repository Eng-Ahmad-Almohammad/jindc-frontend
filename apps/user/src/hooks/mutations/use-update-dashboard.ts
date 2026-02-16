"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";

export function useUpdateDashboard() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      dashboardId,
      data,
    }: {
      dashboardId: string;
      data: Partial<Dashboard>;
    }) => {
      const response = await apiPatch<
        CustomResponse<Dashboard>,
        Partial<Dashboard>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_DASHBOARD,
        lang,
        endpointReplacements: {
          DASHBOARD_ID: dashboardId,
        },
        body: data,
      });

      return response;
    },
  });
}
