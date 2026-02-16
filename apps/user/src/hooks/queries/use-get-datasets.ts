import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";

export function useGetDatasets({
  type,
}: {
  type: "published" | "unpublished" | "all";
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<Dataset>>({
    queryKey: ["GetDatasets", type],
    queryFn: async () => {
      const datasets = await apiGetPaginated<Dataset>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DATASETS,
        lang,
        params: {
          limit: paginationLimit?.datasets,
          offset: 0,
          ...(type !== "all" && { is_published: type === "published" }),
        },
      });

      return datasets as unknown as CustomPaginatedSupersetResponse<Dataset>;
    },
  });
}
