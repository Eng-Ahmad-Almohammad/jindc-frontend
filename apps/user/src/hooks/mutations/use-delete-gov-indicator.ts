"use client";

import { apiDelete } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useDeleteGovIndicator() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      govId,
      indicatorId,
    }: {
      govId: string;
      indicatorId: string;
    }) => {
      const response = await apiDelete<CustomResponse<null>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_GOV_INDICATOR,
        endpointReplacements: {
          GOV_ID: govId,
          INDICATOR_ID: indicatorId,
        },
        lang,
      });

      return response;
    },
  });
}
