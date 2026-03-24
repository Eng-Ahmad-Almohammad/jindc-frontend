"use client";

import { apiDelete } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import type { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useDeleteReminder() {
  const { lang } = useI18n();

  return useMutation<CustomResponse<null>, unknown, { id: string }>({
    mutationFn: async ({ id }) => {
      return apiDelete<null>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_REMINDER,
        lang,
        endpointReplacements: { REMINDER_ID: id },
      });
    },
  });
}

