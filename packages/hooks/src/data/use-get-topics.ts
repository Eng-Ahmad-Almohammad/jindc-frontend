"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

export function useGetTopics({
  BASE_BACKEND_API,
  query,
  withTree = false,
  publishStatus,
}: {
  BASE_BACKEND_API: string;
  query?: string;
  withTree?: boolean;
  publishStatus?: string;
}) {
  const { lang } = useI18n();
  return useQuery<CustomPaginatedResponse<Topic>>({
    queryKey: ["GetTopics", query, publishStatus, withTree],
    queryFn: async () => {
      const topics = await apiGetPaginated<Topic>({
        baseUrl: BASE_BACKEND_API,
        endpoint: withTree
          ? BackendEndpoints.GET_TOPICS_TREE
          : BackendEndpoints.GET_TOPICS,
        lang,
        params: {
          limit: paginationLimit?.topics,
          offset: 0,
          q: query,
          ...(publishStatus && publishStatus !== "all"
            ? { publish_status: publishStatus }
            : {}),
        },
      });
      return topics;
    },
  });
}
