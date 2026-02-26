"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { CreateTrendingKpiBody } from "@/schemas";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateTrendingKPI() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<CreateTrendingKpiBody> }) => {
      const response = await apiPost<
        CustomResponse<CreateTrendingKpiBody>,
        Partial<CreateTrendingKpiBody>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_TRENDING_KPI,
        lang,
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
