"use client";

import { BASE_BACKEND_API } from "@/constants";
import { GovernorateClockSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPut } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";

export function useUpdateGovernorate() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      govId,
      data,
    }: {
      govId: string;
      data: GovernorateClockSchema;
    }) => {
      const response = await apiPut<
        CustomResponse<Governorate>,
        GovernorateClockSchema
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_GOVERNORATE,
        lang,
        endpointReplacements: {
          GOV_ID: govId,
        },
        body: data,
      });

      return response;
    },
  });
}
