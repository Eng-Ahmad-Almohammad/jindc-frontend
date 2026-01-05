"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { IndicatorChartType } from "@workspace/types";

export const useGetTopicTrendCharts = ({
  topicId,
  place,
  placeId,
}: {
  topicId?: string;
  place?: "main" | "gov";
  placeId?: string;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ kpis: IndicatorChartType[] }>>({
    queryKey: ["GetTopicTrendCharts", topicId, place, placeId],
    queryFn: async () => {
      const response = await apiGet<{ kpis: IndicatorChartType[] }>({
        baseUrl: BASE_BACKEND_API,
        lang,
        endpoint: BackendEndpoints.GET_TOPIC_TREND_CHARTS,
        params: { topic_id: topicId, place, place_id: placeId },
      });

      return response;
    },
  });
};
