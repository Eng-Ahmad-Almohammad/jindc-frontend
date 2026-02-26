"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { UpdateTrendingKPIFormSchema } from "@/schemas";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TrendingKpi } from "@workspace/types";

export function useUpdateTrendingKPI() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      trendingKpiId,
      data,
    }: {
      trendingKpiId: string;
      data: Partial<UpdateTrendingKPIFormSchema>;
    }) => {
      const response = await apiPatch<
        CustomResponse<TrendingKpi>,
        Partial<UpdateTrendingKPIFormSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_TRENDING_KPI,
        lang,
        endpointReplacements: {
          TRENDING_KPI_ID: trendingKpiId,
        },
        body: data,
      });

      return response;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["GetTrendingKPIs"],
      });
    },
  });
}
