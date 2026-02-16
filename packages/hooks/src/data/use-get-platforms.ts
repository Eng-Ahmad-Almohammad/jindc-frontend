"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";

export function useGetPlatforms({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Platform[]>>({
    queryKey: ["GetPlatforms", isPublic],
    queryFn: async () => {
      const response = await apiGet<Platform[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_PLATFORMS
          : BackendEndpoints.GET_PLATFORMS,
        lang,
      });

      return response;
    },
  });
}
