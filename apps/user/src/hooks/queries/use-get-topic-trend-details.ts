"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type { CustomResponse } from "@workspace/api";
import type { TrendingKpi } from "@workspace/types";

export const useGetTopicTrendDetails = ({
  chartId,
  isEnabled = false,
}: {
  chartId: string;
  isEnabled?: boolean;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<TrendingKpi>>({
    queryKey: ["GetTopicTrendDetails", chartId],
    enabled: isEnabled && !!chartId,
    queryFn: async () => {
      const response = await apiGet<TrendingKpi>({
        baseUrl: BASE_BACKEND_API,
        lang,
        endpoint: BackendEndpoints.GET_TREND_DETAILS,
        endpointReplacements: {
          CHART_ID: chartId,
        },
      });

      return response;
    },
  });
};
