"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CreateKPISchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateKPI() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<CreateKPISchema> }) => {
      const response = await apiPost<
        CustomResponse<CreateKPISchema>,
        Partial<CreateKPISchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_KPI,
        lang,
        body: data,
      });

      return response;
    },
  });
}
