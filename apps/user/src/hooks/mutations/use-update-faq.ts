"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FaqFooterSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Faq } from "@workspace/types";

export function useUpdateFaq() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: FaqFooterSchema;
    }) => {
      const response = await apiPatch<Faq, Partial<Faq> & FaqFooterSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_FAQ,
        lang,
        endpointReplacements: {
          FAQ_ID: id,
        },
        body: data,
      });

      return response;
    },
  });
}

