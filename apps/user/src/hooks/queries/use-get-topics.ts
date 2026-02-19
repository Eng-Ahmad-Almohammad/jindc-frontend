"use client";

import { apiGetPaginated } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic, WorkflowFilterStatus } from "@workspace/types";

export function useGetTopics({
  BASE_BACKEND_API,
  query,
  withTree = false,
  workflow_status,
}: {
  BASE_BACKEND_API: string;
  query?: string;
  withTree?: boolean;
  workflow_status?: WorkflowFilterStatus;
}) {
  const { lang } = useI18n();
  return useQuery<CustomPaginatedResponse<Topic>>({
    queryKey: ["GetTopics", query, workflow_status, withTree],
    queryFn: async () => {
      const topics = await apiGetPaginated<Topic>({
        baseUrl: BASE_BACKEND_API,
        endpoint: withTree
          ? BackendEndpoints.GET_TOPICS_TREE
          : BackendEndpoints.GET_TOPICS_ADMIN,
        lang,
        params: {
          limit: paginationLimit?.topics,
          offset: 0,
          ...(query ? { q: query } : {}),
          ...(workflow_status ? { workflow_status } : {}),
        },
      });

      return topics;
    },
  });
}
