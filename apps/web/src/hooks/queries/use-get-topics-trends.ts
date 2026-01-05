"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CityCode } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

export const useGetTopicsTrends = ({
  place = "main",
  govCode,
}: {
  place?: "main" | "gov";
  govCode?: CityCode;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ topics: Topic[] }>>({
    queryKey: ["GetTopicsTrends", place, govCode, lang],
    queryFn: async () => {
      const response = await apiGet<{ topics: Topic[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TOPICS_TRENDS,
        lang,
        params: {
          place,
          gov_code: govCode,
        },
      });

      return response;
    },
  });
};
