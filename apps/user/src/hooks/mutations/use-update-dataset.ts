"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";

export function useUpdateDataset() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      datasetId,
      data,
    }: {
      datasetId: string;
      data: Partial<Dataset>;
    }) => {
      const response = await apiPatch<
        CustomResponse<Dataset>,
        Partial<Dataset>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_DATASET_ADMIN,
        lang,
        endpointReplacements: {
          DATASET_ID: datasetId,
        },
        body: data,
      });

      return response;
    },
  });
}
