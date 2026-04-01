"use client";

import { apiPut } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import {
  CreateTableMetadataPayload,
  TableMetadata,
} from "@/types/table-metadata";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useUpdateTableMetadata() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: CreateTableMetadataPayload;
    }) => {
      const response = await apiPut<
        CustomResponse<TableMetadata>,
        CreateTableMetadataPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_TABLE_METADATA_ADMIN,
        endpointReplacements: {
          TABLE_METADATA_ID: id,
        },
        lang,
        body: data,
      });

      return response;
    },
  });
}

