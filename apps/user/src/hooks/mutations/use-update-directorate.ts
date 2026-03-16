"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import { DirectorateFormSchema } from "@/schemas";

export function useUpdateDirectorate() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      directorateId,
      data,
    }: {
      directorateId: string;
      data: DirectorateFormSchema;
    }): Promise<CustomResponse<Directorate>> => {
      const response = await apiPatch<Directorate, DirectorateFormSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_DIRECTORATE,
        lang,
        endpointReplacements: { DIRECTORATE_ID: directorateId },
        body: data,
      });

      return response;
    },
  });
}
