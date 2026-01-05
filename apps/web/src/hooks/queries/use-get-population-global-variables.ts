"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PopulationGlobalVariables } from "@workspace/types";

export function useGetPopulationGlobalVariables() {
  const { lang } = useI18n();

  return useQuery<PopulationGlobalVariables | null>({
    queryKey: ["GetPopulationGlobalVariables", lang],
    queryFn: async () => {
      const response = await apiGet<CustomResponse<PopulationGlobalVariables>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_POPULATION_GLOBAL_VARIABLES,
        lang,
      });

      if (response.success && response.data && Array.isArray(response.data)) {
        // API returns an array, but it's a singleton - return first item or null
        return response.data.length > 0 ? response.data[0] : null;
      }

      return null;
    },
  });
}
