"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterPolicySchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";

export function useUpdatePolicy() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: FooterPolicySchema;
    }) => {
      const response = await apiPatch<
        Policy,
        FooterPolicySchema & Partial<Policy>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_POLICY,
        lang,
        endpointReplacements: {
          POLICY_ID: id,
        },
        body: data,
      });

      return response;
    },
  });
}
