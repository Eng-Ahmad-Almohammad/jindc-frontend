"use client";

import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";

export function useGetPlatforms({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Platform[]>>({
    queryKey: ["GetPlatforms"],
    queryFn: async () => {
      const response = await apiGet<Platform[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PLATFORMS,
        lang,
      });

      return response;
    },
  });
}
