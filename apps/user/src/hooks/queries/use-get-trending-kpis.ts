import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TrendingKpi, WorkflowFilterStatus } from "@workspace/types";

export function useGetTrendingKPIs({
  page,
  pageSize = paginationLimit?.kpis,
  place_id,
  topic_id,
  place = "main",
  workflow_status,
}: {
  page: number;
  pageSize?: number;
  place_id?: string;
  topic_id?: string;
  place?: "main" | "gov" | "topic" | "section";
  workflow_status?: WorkflowFilterStatus;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<TrendingKpi>>({
    queryKey: [
      "GetTrendingKPIs",
      page,
      place,
      place_id,
      topic_id,
      workflow_status,
    ],
    queryFn: async () => {
      const trendingKpis = await apiGetPaginated<TrendingKpi>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TRENDING_KPIS,
        lang,
        params: {
          limit: pageSize,
          offset: 0,
          ...(place ? { place } : {}),
          ...(topic_id ? { topic_id } : {}),
          ...(topic_id ? { topic_id } : {}),
          ...(workflow_status ? { workflow_status } : {}),
        },
      });

      return trendingKpis as unknown as CustomPaginatedSupersetResponse<TrendingKpi>;
    },
  });
}
