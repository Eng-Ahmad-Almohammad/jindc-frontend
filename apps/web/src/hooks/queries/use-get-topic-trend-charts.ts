"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CityCode } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";

export const useGetTopicTrendCharts = ({
  topicId,
  place,
  govCode,
}: {
  topicId?: string;
  place?: "main" | "gov";
  govCode?: CityCode;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ kpis: TopicTrendChartType[] }>>({
    queryKey: ["GetTopicTrendCharts", topicId, place, govCode],
    enabled: !!topicId,
    queryFn: async () => {
      const response = await apiGet<{ kpis: TopicTrendChartType[] }>({
        baseUrl: BASE_BACKEND_API,
        lang,
        endpoint: BackendEndpoints.GET_TOPIC_TREND_CHARTS,
        params: { topic_id: topicId, place, gov_code: govCode },
      });

      return response;
    },
  });
};
