"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGetPaginated } from "@/api";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";

export function useGetRoles({ enabled = true }: { enabled?: boolean } = {}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Role>>({
    queryKey: ["GetRoles"],
    enabled,
    queryFn: async () => {
      const response = await apiGetPaginated<Role>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_ROLES,
        lang,
        params: {
          limit: paginationLimit.roles,
          offset: 0,
        },
      });

      return response;
    },
  });
}
