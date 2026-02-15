import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";

export function useGetKPIs({
  page,
  pageSize = paginationLimit?.kpis,
  entityId,
  isDetailsKpi = false,
  place = "main",
}: {
  page: number;
  pageSize?: number;
  entityId?: string;
  isDetailsKpi?: boolean;
  place?: "main" | "gov" | "topic" | "section";
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<KPI>>({
    queryKey: ["GetKPIs", page, place, entityId, isDetailsKpi],
    queryFn: async () => {
      const kpis = await apiGetPaginated<KPI>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_KPIS,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          place,
          ...(entityId ? { id: entityId } : {}),
          ...(isDetailsKpi ? { is_main: isDetailsKpi } : {}),
        },
      });

      return kpis as unknown as CustomPaginatedSupersetResponse<KPI>;
    },
  });
}
