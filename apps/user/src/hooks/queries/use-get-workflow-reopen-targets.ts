"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { WorkflowReopenTargetStep } from "@workspace/types";

export type UseGetWorkflowReopenTargetsParams = {
  instanceId: string;
  limit?: number;
  offset?: number;
  enabled?: boolean;
};

/** Fetches paginated reopen target steps for a workflow instance. */
export function useGetWorkflowReopenTargets({
  instanceId,
  limit = paginationLimit.workflowReopenTargets,
  offset = 0,
  enabled = true,
}: UseGetWorkflowReopenTargetsParams) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<WorkflowReopenTargetStep>>({
    queryKey: ["GetWorkflowReopenTargets", instanceId, limit, offset],
    enabled: Boolean(instanceId) && enabled,
    queryFn: async () => {
      return apiGetPaginated<WorkflowReopenTargetStep>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_REOPEN_TARGETS,
        lang,
        endpointReplacements: { INSTANCE_ID: instanceId },
        params: { limit, offset },
      });
    },
  });
}
