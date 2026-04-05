"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";

export type { TreeRangeParams } from "@workspace/hooks";

export function useGetMinistryPlanningIndicatorSection() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Section>>({
    queryKey: ["useGetMinistryPlanningIndicatorSection"],
    queryFn: async () => {
      const response = await apiGet<Section>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MINISTRY_PLANNING_INDICATOR_SECTION,
        lang,
      });

      return response;
    },
  });
}
