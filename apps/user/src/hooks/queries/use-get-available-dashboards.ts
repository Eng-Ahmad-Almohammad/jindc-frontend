"use client";

import { apiGetPaginated } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableDashboard } from "@workspace/types";

export function useGetAvailableDashboards({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<AvailableDashboard>>({
    queryKey: ["GetAvailableDashboards"],
    queryFn: async () => {
      const dashboards = await apiGetPaginated<AvailableDashboard>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_DASHBOARDS,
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
