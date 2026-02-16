"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { GovIndicatorSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";

export function useCreateGovIndicator({
  isDetailsKpi = false,
}: {
  isDetailsKpi?: boolean;
}) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
      govId,
    }: {
      data: GovIndicatorSchema;
      govId: string;
    }) => {
      const response = await apiPost<CustomResponse<KPI>, GovIndicatorSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_GOV_INDICATOR,
        endpointReplacements: {
          GOV_ID: govId,
        },
        lang,
        body: {
          ...data,
          ...(isDetailsKpi ? { is_main: isDetailsKpi } : {}),
        },
      });

      return response;
    },
  });
}
