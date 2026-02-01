"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterHelpCenterSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";

export function useCreateHelpCenter() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: FooterHelpCenterSchema & {
        media_file?: File;
      };
    }) => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      const response = await apiPost<HelpCenterCard, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_HELP_CENTER,
        lang,
        body: formData,
        isFormData: true,
      });

      return response;
    },
  });
}
