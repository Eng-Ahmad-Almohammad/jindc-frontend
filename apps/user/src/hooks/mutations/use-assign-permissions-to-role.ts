"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useAssignPermissionsToRole() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      roleId,
      permissionIds,
    }: {
      roleId: string;
      permissionIds: string[];
    }) => {
      const response = await apiPost<unknown, { permission_ids: string[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.ASSIGN_PERMISSIONS_TO_ROLE,
        lang,
        endpointReplacements: { ROLE_ID: roleId },
        body: { permission_ids: permissionIds },
      });

      return response;
    },
  });
}
