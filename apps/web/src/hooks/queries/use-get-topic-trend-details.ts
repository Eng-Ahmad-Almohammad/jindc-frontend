"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";

export const useGetTopicTrendDetails = ({
  chartId,
  isEnabled = false,
}: {
  chartId: string;
  isEnabled?: boolean;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<TopicTrendChartType>>({
    queryKey: ["GetTopicTrendDetails", chartId],
    enabled: isEnabled,
    queryFn: async () => {
      const response = await apiGet<TopicTrendChartType>({
        baseUrl: BASE_BACKEND_API,
        lang,
        endpoint: BackendEndpoints.GET_TOPIC_TREND_DETAILS,
        endpointReplacements: {
          CHART_ID: chartId,
        },
      });

      return response;
    },
  });
};
