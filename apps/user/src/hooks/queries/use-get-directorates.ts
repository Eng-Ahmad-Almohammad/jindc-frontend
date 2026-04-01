"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import { useSearchParams } from "next/navigation";

export function useGetDirectorates({
  page = 1,
  limit = paginationLimit.directorates,
  is_active,
  search,
  enabled = true,
}: {
  page?: number;
  limit?: number;
  is_active?: boolean | string;
  search?: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();
  const searchParams = useSearchParams();
  const searchParam = search ?? searchParams.get("search") ?? undefined;
  const rawIsActive =
    is_active ?? searchParams.get("is_active") ?? undefined;
  const isActiveParam =
    rawIsActive === "all" || rawIsActive === undefined || rawIsActive === ""
      ? undefined
      : rawIsActive === "true"
        ? true
        : rawIsActive === "false"
          ? false
          : undefined;

  return useQuery<CustomPaginatedSupersetResponse<Directorate>>({
    queryKey: ["GetDirectorates", page, limit, isActiveParam, searchParam],
    enabled,
    queryFn: async () => {
      const response = await apiGetPaginated<Directorate>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DIRECTORATES,
        lang,
        params: {
          limit: limit.toString(),
          offset: ((page - 1) * limit).toString(),
          ...(isActiveParam !== undefined
            ? { is_active: isActiveParam.toString() }
            : {}),
          ...(searchParam ? { search: searchParam } : {}),
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<Directorate>;
    },
  });
}
