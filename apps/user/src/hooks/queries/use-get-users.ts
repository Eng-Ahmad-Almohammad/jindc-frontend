"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import {
  CustomPaginatedSupersetResponse,
  apiGetPaginated,
} from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { User } from "@workspace/types";

export function useGetUsers({
  search,
  roleIds,
  permissionCodes,
  ordering,
  isActive = true,
}: {
  search?: string;
  roleIds?: string[];
  permissionCodes?: string[];
  ordering?: string;
  isActive?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<User>>({
    queryKey: [
      "GetUsers",
      search,
      roleIds?.join(","),
      permissionCodes?.join(","),
      ordering,
      isActive,
    ],
    queryFn: async () => {
      const params: Record<string, string | number | boolean | undefined> = {
        limit: paginationLimit.users,
        offset: 0,
        is_active: isActive,
      };
      if (search) params.search = search;
      if (ordering) params.ordering = ordering;
      if (roleIds?.length) params.roles = roleIds.join(",");
      if (permissionCodes?.length)
        params.permissions = permissionCodes.join(",");

      const response = await apiGetPaginated<User>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_USERS,
        lang,
        params,
      });

      return response as unknown as CustomPaginatedSupersetResponse<User>;
    },
  });
}
