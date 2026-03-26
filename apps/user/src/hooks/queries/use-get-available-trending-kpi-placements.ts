"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableTrendingKpiPlacement } from "@workspace/types";

export function useGetAvailableTrendingKpiPlacements({
  place_type,
  gov_code,
}: {
  place_type?: "main" | "gov" | "topic" | "section";
  gov_code?: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<AvailableTrendingKpiPlacement>>({
    queryKey: ["GetAvailableTrendingKpiPlacements", place_type, gov_code],
    queryFn: async () => {
      const placements = await apiGet<AvailableTrendingKpiPlacement>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_PLACEMENTS_TRENDING_KPIS,
        lang,
        params: {
          ...(place_type ? { place_type } : {}),
          ...(gov_code ? { gov_code } : {}),
        },
      });

      return placements;
    },
  });
}
