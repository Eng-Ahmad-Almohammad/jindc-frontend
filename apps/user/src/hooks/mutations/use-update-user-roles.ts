"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useUpdateUserRoles() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      userId,
      roleIds,
    }: {
      userId: string;
      roleIds: string[];
    }) => {
      const response = await apiPost<unknown, { role_ids: string[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_USER_ROLES,
        lang,
        endpointReplacements: { USER_ID: userId },
        body: { role_ids: roleIds },
      });

      return response;
    },
  });
}
