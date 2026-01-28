"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterInstructionSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";

export function useUpdateInstructions() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: FooterInstructionSchema;
    }) => {
      const response = await apiPatch<Instruction, Partial<Instruction>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_SERVICE_INSTRUCTION,
        lang,
        endpointReplacements: {
          SERVICE_INSTRUCTION_ID: id,
        },
        body: data,
      });

      return response;
    },
  });
}
