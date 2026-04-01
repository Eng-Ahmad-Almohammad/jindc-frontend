"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import {
  CreateTableMetadataPayload,
  TableMetadata,
} from "@/types/table-metadata";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateTableMetadata() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: CreateTableMetadataPayload }) => {
      const response = await apiPost<
        CustomResponse<TableMetadata>,
        CreateTableMetadataPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_TABLE_METADATA_ADMIN,
        lang,
        body: data,
      });

      return response;
    },
  });
}
