"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicFollow } from "@workspace/types";

export function useGetMyFollows() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<TopicFollow[]>>({
    queryKey: ["GetMyFollows", lang],
    queryFn: async () => {
      const response = await apiGet<TopicFollow[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MY_FOLLOWS,
        lang,
      });

      return response;
    },
  });
}

