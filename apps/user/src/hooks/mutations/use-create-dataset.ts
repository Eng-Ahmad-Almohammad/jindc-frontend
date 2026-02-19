"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { CreateDatasetSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateDataset() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<CreateDatasetSchema> }) => {
      const response = await apiPost<
        CustomResponse<CreateDatasetSchema>,
        Partial<CreateDatasetSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_DATASET_ADMIN,
        lang,
        body: data,
      });

      return response;
    },
  });
}
