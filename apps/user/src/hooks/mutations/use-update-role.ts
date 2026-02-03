"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";

export type UpdateRoleBody = {
  name: string;
  description?: string;
  is_protected: boolean;
  is_active: boolean;
  one_user_only: boolean;
};

export function useUpdateRole() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      roleId,
      data,
    }: {
      roleId: string;
      data: UpdateRoleBody;
    }) => {
      const response = await apiPatch<Role, UpdateRoleBody>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_ROLE,
        lang,
        endpointReplacements: { ROLE_ID: roleId },
        body: data,
      });

      return response;
    },
  });
}
