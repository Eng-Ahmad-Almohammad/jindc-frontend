"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableDashboard } from "@workspace/types";

export function useGetAvailableDashboards({
  page = 1,
}: {
  page?: number;
} = {}) {
  const { lang } = useI18n();
  const limit = paginationLimit?.dashboards;

  return useQuery<CustomPaginatedResponse<AvailableDashboard>>({
    queryKey: ["GetAvailableDashboards", page, limit],
    queryFn: async () => {
      const dashboards = await apiGetPaginated<AvailableDashboard>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_DASHBOARDS_ADMIN,
        lang,
        params: {
          limit,
          offset: (page - 1) * limit,
        },
      });

      return dashboards;
    },
  });
}
