"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiDelete } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useDeleteHelpCenter() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      const response = await apiDelete<null>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_HELP_CENTER,
        lang,
        endpointReplacements: {
          CARD_ID: id,
        },
      });

      return response;
    },
  });
}
