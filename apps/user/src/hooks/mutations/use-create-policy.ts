"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterPolicySchema } from "@/schemas";
import { slugify } from "@/utils";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";

export function useCreatePolicy() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: FooterPolicySchema }) => {
      const response = await apiPost<Policy, FooterPolicySchema & Policy>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_POLICY,
        lang,
        body: {
          ...data,
          slug: slugify(data.title_en),
        },
      });

      return response;
    },
  });
}
