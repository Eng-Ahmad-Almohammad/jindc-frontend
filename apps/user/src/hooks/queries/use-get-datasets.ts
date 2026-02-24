import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dataset, WorkflowFilterStatus } from "@workspace/types";

export function useGetDatasets({
  type,
  workflow_status,
  parent_id,
  page = 1,
  pageSize = paginationLimit?.datasets,
}: {
  type: "published" | "unpublished" | "all";
  workflow_status?: WorkflowFilterStatus;
  parent_id?: string;
  page?: number;
  pageSize?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<Dataset>>({
    queryKey: ["GetDatasets", type, workflow_status, parent_id, page, pageSize],
    queryFn: async () => {
      const datasets = await apiGetPaginated<Dataset>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DATASETS_ADMIN,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          ...(type !== "all" && { is_published: type === "published" }),
          ...(workflow_status ? { workflow_status } : {}),
          ...(parent_id ? { parent_id } : {}),
        },
      });

      return datasets as unknown as CustomPaginatedSupersetResponse<Dataset>;
    },
  });
}
