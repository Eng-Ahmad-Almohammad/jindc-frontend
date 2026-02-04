"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterHelpCenterSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";

export function useUpdateHelpCenter() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
      processType = "update",
    }: {
      id: string;
      data: Partial<FooterHelpCenterSchema> & {
        media_file?: File;
      };
      processType?: "delete" | "update";
    }) => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      const response = await apiPatch<HelpCenterCard, FormData | object>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_HELP_CENTER,
        lang,
        endpointReplacements: {
          CARD_ID: id,
        },
        body:
          processType === "delete"
            ? {
                media_file: null,
              }
            : formData,
        isFormData: processType === "delete" ? false : true,
      });

      return response;
    },
  });
}
