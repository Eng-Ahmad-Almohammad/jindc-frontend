"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Workflow } from "@workspace/types";

export function useGetWorkflows({
  page = 1,
  pageSize = paginationLimit.workflows,
}: {
  page?: number;
  pageSize?: number;
} = {}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<Workflow>>({
    queryKey: ["GetWorkflows", page, pageSize],
    queryFn: async () => {
      const response = await apiGetPaginated<Workflow>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOWS,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<Workflow>;
    },
  });
}
