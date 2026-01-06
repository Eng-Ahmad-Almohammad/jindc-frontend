"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import {
  CustomResponse,
  apiGet,
} from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";

export const useGetSectionsTrends = ({ topicId }: { topicId: string }) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<{ sections: Section[] }>>({
    queryKey: ["GetSectionsTrends", topicId, lang],
    queryFn: async () => {
      const response = await apiGet<{ sections: Section[] }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SECTIONS_TRENDS,
        lang,
        params: {
          topic_id: topicId,
        },
      });

      return response;
    },
  });
};
