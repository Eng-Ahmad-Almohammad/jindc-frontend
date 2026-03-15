"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import { DirectorateFormSchema } from "@/schemas";

export function useCreateDirectorate() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: DirectorateFormSchema;
    }): Promise<CustomResponse<Directorate>> => {
      const response = await apiPost<Directorate, DirectorateFormSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_DIRECTORATE,
        lang,
        body: data,
      });

      return response;
    },
  });
}
