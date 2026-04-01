"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type ReopenWorkflowInstanceBody = {
  target_step_execution_id: string;
  notes?: string;
};

export type UseReopenWorkflowInstanceParams = {
  instanceId: string;
  target_step_execution_id: string;
  notes?: string;
};

/** POST reopen on a completed workflow instance with a target step execution. */
export function useReopenWorkflowInstance() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      instanceId,
      target_step_execution_id,
      notes,
    }: UseReopenWorkflowInstanceParams) => {
      const body: ReopenWorkflowInstanceBody = { target_step_execution_id };
      if (notes !== undefined && notes.trim() !== "") {
        body.notes = notes.trim();
      }

      return apiPost<unknown, ReopenWorkflowInstanceBody>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.POST_WORKFLOW_INSTANCE_REOPEN,
        lang,
        endpointReplacements: { INSTANCE_ID: instanceId },
        body,
      });
    },
    onSuccess: () => {
      window.setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetPool"] });
        queryClient.invalidateQueries({ queryKey: ["GetPoolDetails"] });
        queryClient.invalidateQueries({ queryKey: ["GetAuditLog"] });
        queryClient.invalidateQueries({ queryKey: ["GetWorkflowInstances"] });
        queryClient.invalidateQueries({
          queryKey: ["GetWorkflowInstanceDetails"],
        });
      }, 500);
    },
  });
}
