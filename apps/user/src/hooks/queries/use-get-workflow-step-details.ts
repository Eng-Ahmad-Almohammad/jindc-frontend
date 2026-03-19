"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { WorkflowStep } from "@workspace/types";

export function useGetWorkflowStepDetails({
  stepId,
}: {
  stepId: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<WorkflowStep>>({
    queryKey: ["GetWorkflowStepDetails", stepId],
    queryFn: async () => {
      const response = await apiGet<WorkflowStep>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_STEP_DETAILS,
        lang,
        endpointReplacements: { STEP_DEADLINE_CONFIG_ID: stepId },
      });

      return response;
    },
    enabled: Boolean(stepId),
  });
}
