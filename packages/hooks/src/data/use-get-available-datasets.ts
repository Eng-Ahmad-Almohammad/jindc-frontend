import { useQuery } from "@tanstack/react-query";
import {
  CustomPaginatedSupersetResponse,
  apiGetPaginated,
} from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableDataset } from "@workspace/types";

export function useGetAvailableDatasets({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<AvailableDataset>>({
    queryKey: ["GetAvailableDatasets"],
    queryFn: async () => {
      const datasets = await apiGetPaginated<AvailableDataset>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_DATASETS,
        lang,
        params: {
          limit: paginationLimit?.datasets,
          offset: 1,
        },
      });

      return datasets as unknown as CustomPaginatedSupersetResponse<AvailableDataset>;
    },
  });
}
