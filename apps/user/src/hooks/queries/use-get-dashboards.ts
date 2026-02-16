import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";

export function useGetDashboards({
  type,
  entityId,
}: {
  type: "published" | "unpublished" | "all";
  entityId?: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<Dashboard>>({
    queryKey: ["GetDashboards", type, entityId],
    queryFn: async () => {
      const dashboards = await apiGetPaginated<Dashboard>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DASHBOARDS,
        lang,
        params: {
          limit: paginationLimit?.dashboards,
          offset: 0,
          is_published: type === "published",
          entity_id: entityId,
        },
      });

      return dashboards as unknown as CustomPaginatedSupersetResponse<Dashboard>;
    },
  });
}
