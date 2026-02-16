"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PermissionTree } from "@workspace/types";

export function useGetPermissionsTree() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<PermissionTree>>({
    queryKey: ["GetPermissionsTree"],
    queryFn: async () => {
      const response = await apiGet<PermissionTree>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PERMISSIONS_TREE,
        lang,
      });

      return response;
    },
  });
}
