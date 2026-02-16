"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";

export function useGetRoleDetails({ roleId }: { roleId: string }) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Role>>({
    queryKey: ["GetRoleDetails", roleId],
    queryFn: async () => {
      const response = await apiGet<Role>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_ROLE_DETAILS,
        lang,
        endpointReplacements: { ROLE_ID: roleId },
      });

      return response;
    },
    enabled: Boolean(roleId),
  });
}
