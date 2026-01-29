"use client";

import { BASE_BACKEND_API } from "@/constants";
import { PlatformSchema } from "@/schemas";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreatePlatform() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<PlatformSchema> }) => {
      const response = await apiPost<
        CustomResponse<PlatformSchema>,
        Partial<PlatformSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_PLATFORM,
        lang,
        body: data,
      });

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPlatforms"] });
    },
  });
}
