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
  search,
  from_date,
  end_date,
  service_name,
  enabled = true,
}: {
  limit?: number;
  offset?: number;
  application_state?: "open" | "closed";
  search?: string;
  from_date?: string;
  end_date?: string;
  service_name?: "transfer_to_researcher" | "statistical_data_request";
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<ReviewPoolItem>>({
    queryKey: [
      "GetWorkflowInstances",
      limit,
      offset,
      application_state,
      search,
      from_date,
      end_date,
      service_name,
    ],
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
          ...(search ? { search } : {}),
          ...(from_date ? { from_date } : {}),
          ...(end_date ? { end_date } : {}),
          ...(service_name ? { service_name } : {}),
        },
      });

      return response;
    },
  });
}
