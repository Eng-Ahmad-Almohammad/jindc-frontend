"use client";

import { useMutation } from "@tanstack/react-query";
import { apiDelete } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useDeleteEvent({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      const response = await apiDelete<null>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_EVENT,
        lang,
        endpointReplacements: {
          EVENT_ID: id,
        },
      });

      return response;
    },
  });
}
