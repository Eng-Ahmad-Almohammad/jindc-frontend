"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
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

  return useQuery<CustomPaginatedResponse<User>>({
    queryKey: [
      "GetUsers",
      search,
      roleIds,
      permissionCodes,
      ordering,
      isActive,
    ],
    queryFn: async () => {
      const response = await apiGetPaginated<User>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_USERS,
        lang,
        params: {
          limit: paginationLimit.users,
          offset: 0,
          ...(isActive ? { is_active: isActive } : {}),
          ...(search ? { search: search } : {}),
          ...(ordering ? { ordering: ordering } : {}),
          ...(roleIds?.length ? { roles: roleIds.join(",") } : {}),
          ...(permissionCodes?.length
            ? { permissions: permissionCodes.join(",") }
            : {}),
        },
      });

      return response;
    },
  });
}
