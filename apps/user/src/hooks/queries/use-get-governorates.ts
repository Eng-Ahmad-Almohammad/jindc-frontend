"use client";

import { apiGetPaginated } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";

export function useGetGovernorates({
  BASE_BACKEND_API,
  query,
}: {
  BASE_BACKEND_API: string;
  query?: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Governorate>>({
    queryKey: ["GetGovernorates", query],
    queryFn: async () => {
      const governorates = await apiGetPaginated<Governorate>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_GOVERNORATES,
        lang,
        params: {
          limit: paginationLimit?.topics,
          offset: 0,
          q: query,
        },
      });

      return governorates;
    },
  });
}
