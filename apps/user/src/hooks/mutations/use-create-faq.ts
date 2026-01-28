"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FaqFooterSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Faq } from "@workspace/types";

export function useCreateFaq() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: FaqFooterSchema }) => {
      const response = await apiPost<Faq, FaqFooterSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_FAQ,
        lang,
        body: data,
      });

      return response;
    },
  });
}

