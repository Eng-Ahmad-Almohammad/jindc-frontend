"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { StepDeadlineConfig } from "@workspace/types";

/** Fetches step deadline config for a workflow step. Returns 0 or 1 record. */
export function useGetWorkflowStepDeadlineConfig({
  workflowId,
  stepId,
}: {
  workflowId: string;
  stepId: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<StepDeadlineConfig>>({
    queryKey: ["GetWorkflowStepDeadlineConfig", workflowId, stepId],
    queryFn: async () => {
      const response = await apiGetPaginated<StepDeadlineConfig>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_STEP_DEADLINE_CONFIGS,
        lang,
        params: {
          workflow: workflowId,
          step: stepId,
          limit: "2",
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<StepDeadlineConfig>;
    },
    enabled: Boolean(workflowId && stepId),
  });
}
