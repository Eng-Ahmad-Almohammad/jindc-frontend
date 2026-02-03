"use client";

import { BASE_BACKEND_API } from "@/constants";
import { RoleFormSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";

export function useCreateRole() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: RoleFormSchema }) => {
      const response = await apiPost<Role, RoleFormSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_ROLE,
        lang,
        body: data,
      });

      return response;
    },
  });
}
