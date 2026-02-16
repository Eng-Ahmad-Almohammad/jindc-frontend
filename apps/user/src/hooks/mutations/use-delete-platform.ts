"use client";

import { apiDelete } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";

export function useDeletePlatform() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ platformId }: { platformId: string }) => {
      const response = await apiDelete<CustomResponse<Platform>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_PLATFORM,
        lang,
        endpointReplacements: {
          PLATFORM_ID: platformId,
        },
      });

      return response;
    },
  });
}
