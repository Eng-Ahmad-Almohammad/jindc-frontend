"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";

export function useUpdateInstructions() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      instructionId,
      data,
    }: {
      instructionId: string;
      data: Partial<{
        textAr: string;
        textEn: string;
      }>;
    }) => {
      const response = await apiPatch<
        CustomResponse<Dashboard>,
        Partial<{
          text_ar: string;
          text_en: string;
        }>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_SERVICE_INSTRUCTION,
        lang,
        endpointReplacements: {
          SERVICE_INSTRUCTION_ID: instructionId,
        },
        body: {
          text_ar: data.textAr,
          text_en: data.textEn,
        },
      });

      return response;
    },
  });
}
