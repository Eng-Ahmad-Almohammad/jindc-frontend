"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableDashboard } from "@workspace/types";

export function useGetAvailableDashboards() {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<AvailableDashboard>>({
    queryKey: ["GetAvailableDashboards"],
    queryFn: async () => {
      const dashboards = await apiGetPaginated<AvailableDashboard>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_DASHBOARDS_ADMIN,
        lang,
        params: {
          limit: paginationLimit?.dashboards,
          offset: 0,
        },
      });

      return dashboards;
    },
  });
}
