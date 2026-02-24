"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiDelete } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useDeleteDataset() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ datasetId }: { datasetId: string }) => {
      const response = await apiDelete<CustomResponse<null>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_DATASET_ADMIN,
        lang,
        endpointReplacements: {
          DATASET_ID: datasetId,
        },
      });

      return response;
    },
  });
}
