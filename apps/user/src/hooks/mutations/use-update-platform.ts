"use client";

import { BASE_BACKEND_API } from "@/constants";
import { PlatformSchema } from "@/schemas";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";

export function useUpdatePlatform() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: PlatformSchema }) => {
      const response = await apiPatch<
        Platform,
        PlatformSchema & Partial<Platform>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_PLATFORM,
        lang,
        endpointReplacements: {
          PLATFORM_ID: id,
        },
        body: data,
      });

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPlatforms"] });
    },
  });
}
