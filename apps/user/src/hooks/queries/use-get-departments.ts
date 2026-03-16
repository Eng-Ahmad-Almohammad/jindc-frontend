"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Department } from "@workspace/types";
import { useSearchParams } from "next/navigation";

export function useGetDepartments({
  directorateId,
  page = 1,
  limit = paginationLimit.departments,
  is_active,
  search,
}: {
  directorateId: string;
  page?: number;
  limit?: number;
  is_active?: boolean | string;
  search?: string;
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

  return useQuery<CustomPaginatedSupersetResponse<Department>>({
    queryKey: [
      "GetDepartments",
      directorateId,
      page,
      limit,
      isActiveParam,
      searchParam,
    ],
    queryFn: async () => {
      const response = await apiGetPaginated<Department>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DEPARTMENTS,
        lang,
        params: {
          directorate: directorateId,
          limit: limit.toString(),
          offset: ((page - 1) * limit).toString(),
          ...(isActiveParam !== undefined
            ? { is_active: isActiveParam.toString() }
            : {}),
          ...(searchParam ? { search: searchParam } : {}),
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<Department>;
    },
    enabled: !!directorateId,
  });
}
