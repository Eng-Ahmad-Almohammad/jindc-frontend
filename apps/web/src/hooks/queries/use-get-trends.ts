"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CityCode } from "@workspace/types";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

export const useGetTrends = ({
  place = "main",
  govCode,
  placeId,
  topicId,
}: {
  place?: "main" | "gov" | "topic";
  placeId?: string;
  govCode?: CityCode;
  topicId?: string;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ topics: Topic[] }>>({
    queryKey: ["GetTopicsTrends", place, placeId, govCode, lang],
    queryFn: async () => {
      const response = await apiGet<{ topics: Topic[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TRENDS,
        lang,
        params: {
          place,
          ...(govCode ? { gov_code: govCode } : {}),
          ...(placeId ? { place_id: placeId } : {}),
          ...(topicId ? { topic_id: topicId } : {}),
        },
      });

      return response;
    },
  });
};
