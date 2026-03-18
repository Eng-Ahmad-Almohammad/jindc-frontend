import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";

export function useGetDashboards({
  entityId,
  section_id,
  page = 1,
  pageSize = paginationLimit?.dashboards,
}: {
  entityId?: string;
  section_id?: string;
  page?: number;
  pageSize?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<Dashboard>>({
    queryKey: ["GetDashboards", entityId, section_id],
    queryFn: async () => {
      const dashboards = await apiGetPaginated<Dashboard>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DASHBOARDS_ADMIN,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          ...(entityId && { entity_id: entityId }),
          ...(section_id && { section_id }),
        },
      });

      return dashboards as unknown as CustomPaginatedSupersetResponse<Dashboard>;
    },
  });
}
