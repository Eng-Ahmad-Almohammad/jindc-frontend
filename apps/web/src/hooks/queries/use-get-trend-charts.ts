"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CityCode } from "@workspace/types";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";

export const useGetTrendCharts = ({
  resourceId,
  place,
  govCode,
  placeId,
}: {
  resourceId?: string;
  placeId?: string;
  place?: "main" | "gov" | "topic";
  govCode?: CityCode;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ kpis: TopicTrendChartType[] }>>({
    queryKey: [
      "GetTopicTrendCharts",
      resourceId,
      place,
      govCode,
      placeId,
      lang,
    ],
    queryFn: async () => {
      const response = await apiGet<{ kpis: TopicTrendChartType[] }>({
        baseUrl: BASE_BACKEND_API,
        lang,
        endpoint: BackendEndpoints.GET_TREND_CHARTS,
        params: {
          place,
          place_id: placeId,
          topic_id: resourceId,
          gov_code: govCode,
        },
      });

      return response;
    },
  });
};
