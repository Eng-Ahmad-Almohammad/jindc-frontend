"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableKpiPlacement } from "@workspace/types";

export function useGetAvailablePlacements({
  BASE_BACKEND_API,
  endpoint = BackendEndpoints.GET_AVAILABLE_PLACEMENTS,
}: {
  BASE_BACKEND_API: string;
  endpoint?: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<AvailableKpiPlacement>>({
    queryKey: ["GetAvailablePlacements"],
    queryFn: async () => {
      const placements = await apiGet<AvailableKpiPlacement>({
        baseUrl: BASE_BACKEND_API,
        endpoint,
        lang,
      });

      return placements;
    },
  });
}
