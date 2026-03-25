"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { WorkflowStep } from "@workspace/types";

export function useGetWorkflowSteps({
  workflowId,
  page = 1,
  pageSize = paginationLimit.workflowSteps,
}: {
  workflowId: string;
  page?: number;
  pageSize?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<WorkflowStep>>({
    queryKey: ["GetWorkflowSteps", workflowId, page, pageSize],
    queryFn: async () => {
      const response = await apiGetPaginated<WorkflowStep>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_STEPS,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          ...(workflowId ? { workflow: workflowId } : {}),
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<WorkflowStep>;
    },
    enabled: Boolean(workflowId),
  });
}
