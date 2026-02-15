"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiDelete } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useDeleteDashboard() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ dashboardId }: { dashboardId: string }) => {
      const response = await apiDelete<CustomResponse<null>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_DASHBOARD,
        lang,
        endpointReplacements: {
          DASHBOARD_ID: dashboardId,
        },
      });

      return response;
    },
  });
}
