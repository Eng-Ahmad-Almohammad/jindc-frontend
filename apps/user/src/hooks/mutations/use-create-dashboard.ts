"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CreateDashboardSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateDashboard() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<CreateDashboardSchema> }) => {
      const response = await apiPost<
        CustomResponse<CreateDashboardSchema>,
        Partial<CreateDashboardSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_DASHBOARD,
        lang,
        body: data,
      });

      return response;
    },
  });
}
