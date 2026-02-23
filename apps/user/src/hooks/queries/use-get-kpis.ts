import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI, WorkflowFilterStatus } from "@workspace/types";





































export function useGetKPIs({
  page,
  pageSize = paginationLimit?.kpis,
  entityId,
  isDetailsKpi = false,
  place = "main",
  workflow_status,
}: {
  page: number;
  pageSize?: number;
  entityId?: string;
  isDetailsKpi?: boolean;
  place?: "main" | "gov" | "topic" | "section";
  workflow_status?: WorkflowFilterStatus;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<KPI>>({
    queryKey: ["GetKPIs", page, place, entityId, isDetailsKpi, workflow_status],
    queryFn: async () => {
      const kpis = await apiGetPaginated<KPI>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isDetailsKpi
          ? BackendEndpoints.GET_KPIS_GOVERNORATE_DETAILED
          : BackendEndpoints.GET_KPIS,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          ...(isDetailsKpi
            ? { governorate_id: entityId }
            : {
                place,
                ...(entityId ? { id: entityId } : {}),
                ...(isDetailsKpi ? { is_main: isDetailsKpi } : {}),
                ...(workflow_status ? { workflow_status } : {}),
              }),
        },
      });

      return kpis as unknown as CustomPaginatedSupersetResponse<KPI>;
    },
  });
}
