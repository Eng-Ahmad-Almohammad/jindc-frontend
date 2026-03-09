"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicFollow } from "@workspace/types";

export function useGetMyFollows() {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<TopicFollow>>({
    queryKey: ["GetMyFollows", lang],
    queryFn: async () => {
      const response = await apiGetPaginated<TopicFollow>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MY_FOLLOWS,
        lang,
        params: {
          limit: paginationLimit.followings,
          offset: 0,
        },
      });
      console.log(response);
      return response;
    },
  });
}
