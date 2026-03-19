"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";

/** Fetches paginated workflow instances (inquiries) from /workflow/instances/ */
export function useGetWorkflowInstances({
  limit = paginationLimit.reviewPool,
  offset = 0,
}: {
  limit?: number;
  offset?: number;
} = {}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<ReviewPoolItem>>({
    queryKey: ["GetWorkflowInstances", limit, offset],
    queryFn: async () => {
      const response = await apiGetPaginated<ReviewPoolItem>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_INSTANCES,
        lang,
        params: { limit, offset },
      });

      return response;
    },
  });
}
