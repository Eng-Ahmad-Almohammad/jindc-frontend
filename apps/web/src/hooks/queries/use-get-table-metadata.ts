import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TableMetadata } from "@workspace/types";

export function useGetTableMetadata({
  folderId,
  search,
  enabled = true,
}: {
  /** Optional exact folder ContentNode id */
  folderId?: string;
  /** Optional case-insensitive search */
  search?: string;
  enabled?: boolean;
} = {}) {
  const { lang } = useI18n();

  return useQuery<
    CustomResponse<TableMetadata[]>,
    Error,
    CustomResponse<TableMetadata | null>
  >({
    queryKey: ["GetWebTableMetadata", folderId, search],
    enabled,
    queryFn: async () => {
      // Public endpoint: no authentication required.
      return apiGet<TableMetadata[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TABLE_METADATA,
        lang,
        params: {
          folder: folderId,
          search,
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

