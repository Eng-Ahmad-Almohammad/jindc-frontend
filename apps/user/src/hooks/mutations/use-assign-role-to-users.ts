"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useAssignRoleToUsers() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      roleId,
      userIds,
    }: {
      roleId: string;
      userIds: string[];
    }) => {
      const response = await apiPost<unknown, { user_ids: string[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.ASSIGN_ROLE_TO_USERS,
        lang,
        endpointReplacements: { ROLE_ID: roleId },
        body: { user_ids: userIds },
      });

      return response;
    },
  });
}
