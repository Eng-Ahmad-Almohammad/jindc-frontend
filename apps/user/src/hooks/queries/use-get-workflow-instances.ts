"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";

/** Fetches paginated workflow instances from /workflow/instances/ (e.g. inquiries or status=completed). */
export function useGetWorkflowInstances({
  limit = paginationLimit.reviewPool,
  offset = 0,
  application_state,
  enabled = true,
}: {
  limit?: number;
  offset?: number;
  application_state?: "open" | "closed";
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<ReviewPoolItem>>({
    queryKey: ["GetWorkflowInstances", limit, offset, application_state],
    enabled,
    queryFn: async () => {
      const response = await apiGetPaginated<ReviewPoolItem>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_INSTANCES,
        lang,
        params: {
          limit,
          offset,
          ...(application_state ? { application_state } : {}),
        },
      });

      return response;
    },
  });
}
