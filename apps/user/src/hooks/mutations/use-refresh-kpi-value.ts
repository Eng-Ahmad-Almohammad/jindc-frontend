"use client";

import { apiPut } from "@/api";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";

export function useRefreshKPIValue() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      kpiId,
      BASE_BACKEND_API,
      save_current_as_previous = true,
    }: {
      kpiId: string;
      BASE_BACKEND_API: string;
      save_current_as_previous?: boolean;
    }) => {
      const response = await apiPut<
        CustomResponse<KPI>,
        { save_current_as_previous?: boolean }
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.REFRESH_KPI_VALUE.replace("KPI_ID", kpiId),
        lang,
        body: {
          save_current_as_previous,
        },
      });

      return response;
    },
  });
}
