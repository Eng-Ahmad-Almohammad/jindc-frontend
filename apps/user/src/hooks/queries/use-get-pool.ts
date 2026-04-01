"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";

export type ReviewPoolContentType =
  | "kpi"
  | "kpiwithtrends"
  | "dataset"
  | "dashboard"
  | "topic"
  | "section"
  | "folder"
  | "researcher_application"
  | "request_data_application"
  | "external_entity_excel_application";

export type PoolVariant = "review-pool" | "assigned";

export type UseGetPoolParams = {
  variant?: PoolVariant;
  limit?: number;
  offset?: number;
  content_type?: ReviewPoolContentType;
  search?: string;
  submitted_by?: string;
  enabled?: boolean;
};

export function useGetPool({
  variant = "review-pool",
  limit = paginationLimit.reviewPool,
  offset = 0,
  content_type,
  search,
  submitted_by,
  enabled = true,
}: UseGetPoolParams = {}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<ReviewPoolItem>>({
    queryKey: [
      "GetPool",
      variant,
      limit,
      offset,
      content_type,
      search,
      submitted_by,
    ],
    enabled: enabled,
    queryFn: async () => {
      const response = await apiGetPaginated<ReviewPoolItem>({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          variant === "assigned"
            ? BackendEndpoints.GET_ASSIGNED
            : BackendEndpoints.GET_REVIEW_POOL,
        lang,
        params: {
          limit,
          offset,
          ...(content_type ? { content_type } : {}),
          ...(search ? { search } : {}),
          ...(submitted_by ? { submitted_by } : {}),
        },
      });

      return response;
    },
  });
}
