"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { LiaisonRole } from "@workspace/types";

export function useGetLiaisonRoles({
  enabled = true,
}: {
  enabled?: boolean;
} = {}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<LiaisonRole>>({
    queryKey: ["GetLiaisonRoles"],
    enabled,
    queryFn: async () => {
      const response = await apiGetPaginated<LiaisonRole>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_LIAISON_OFFICER_ROLES,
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
