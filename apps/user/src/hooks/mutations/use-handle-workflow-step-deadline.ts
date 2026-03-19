"use client";

import { apiPatch, apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { UpdateWorkflowStepBody, WorkflowStep } from "@workspace/types";

export function useHandleWorkflowStepDeadline() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      stepDeadlineConfigId,
      data,
      isCreate,
    }: {
      stepDeadlineConfigId?: string;
      data: UpdateWorkflowStepBody;
      isCreate: boolean;
    }) => {
      const response = await (isCreate ? apiPost : apiPatch)<
        WorkflowStep,
        UpdateWorkflowStepBody
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: isCreate
          ? BackendEndpoints.CREATE_WORKFLOW_STEP_DEADLINE_CONFIG
          : BackendEndpoints.UPDATE_WORKFLOW_STEP_DEADLINE_CONFIG,
        lang,
        endpointReplacements: {
          STEP_DEADLINE_CONFIG_ID: stepDeadlineConfigId ?? "",
        },
        body: data,
      });

      return response;
    },
  });
}
