"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TableMetadata } from "@/types/table-metadata";

export function useGetTableMetadata({
  folderId,
  enabled = true,
}: {
  folderId?: string;
  enabled?: boolean;
} = {}) {
  const { lang } = useI18n();

  return useQuery<
    CustomResponse<TableMetadata[]>,
    Error,
    CustomResponse<TableMetadata | null>
  >({
    queryKey: ["GetTableMetadata", folderId],
    enabled: enabled && !!folderId,
    queryFn: async () => {
      return apiGet<TableMetadata[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TABLE_METADATA_ADMIN,
        lang,
        params: {
          folder: folderId,
        },
      });
    },
    select: (response) => ({
      message: response.message,
      success: response.success,
      error: response.error,
      data: response.data?.[0] ?? null,
      results: response.results?.[0] ?? null,
      columns: response.columns?.[0] ?? null,
    }),
  });
}
