import { apiGetPaginated } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableDataset } from "@workspace/types";

export function useGetAvailableDatasets({
  BASE_BACKEND_API,
  page = 1,
  pageSize = paginationLimit?.datasets,
}: {
  BASE_BACKEND_API: string;
  page?: number;
  pageSize?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<AvailableDataset>>({
    queryKey: ["GetAvailableDatasets", page, pageSize],
    queryFn: async () => {
      const datasets = await apiGetPaginated<AvailableDataset>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_DATASETS,
        lang,
        params: {
          page_size: pageSize,
          page,
        },
      });

      return datasets as unknown as CustomPaginatedSupersetResponse<AvailableDataset>;
    },
  });
}
