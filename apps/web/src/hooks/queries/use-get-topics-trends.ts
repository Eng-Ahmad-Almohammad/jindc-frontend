"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

export const useGetTopicsTrends = ({ place }: { place: "main" | "gov" }) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ topics: Topic[] }>>({
    queryKey: ["GetTopicsTrends", place, lang],
    queryFn: async () => {
      const response = await apiGet<{ topics: Topic[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TOPICS_TRENDS,
        lang,
        params: {
          place,
        },
      });

      return response;
    },
  });
};
