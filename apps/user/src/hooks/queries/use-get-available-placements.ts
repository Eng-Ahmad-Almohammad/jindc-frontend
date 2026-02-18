"use client";

import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailablePlacement } from "@workspace/types";

export function useGetAvailablePlacements({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<AvailablePlacement>>({
    queryKey: ["GetAvailablePlacements"],
    queryFn: async () => {
      const placements = await apiGet<AvailablePlacement>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_PLACEMENTS,
        lang,
      });

      return placements;
    },
  });
}
