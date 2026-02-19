"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableKpiPlacement } from "@workspace/types";

export function useGetAvailableKpiPlacements({
  place_type,
}: {
  place_type?: "main" | "gov" | "topic" | "section";
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<AvailableKpiPlacement>>({
    queryKey: ["GetAvailablePlacements", place_type],
    queryFn: async () => {
      const placements = await apiGet<AvailableKpiPlacement>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_PLACEMENTS,
        lang,
        params: {
          ...(place_type ? { place_type } : {}),
        },
      });

      return placements;
    },
  });
}
