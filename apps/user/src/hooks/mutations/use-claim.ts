"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolAssignmentResponse } from "@workspace/types";

/** Response data from POST claim and POST unclaim */

export type ClaimApplicationAction = "claim" | "unclaim";

export type UseClaimApplicationParams = {
  instanceId: string;
  action: ClaimApplicationAction;
};

export function useClaimApplication() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ instanceId, action }: UseClaimApplicationParams) => {
      const response = await apiPost<ReviewPoolAssignmentResponse, null>({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          action === "unclaim"
            ? BackendEndpoints.UNCLAIM_APPLICATIONS
            : BackendEndpoints.CLAIM_APPLICATIONS,
        lang,
        endpointReplacements: { INSTANCE_ID: instanceId },
        body: undefined,
      });

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPool"] });
      queryClient.invalidateQueries({ queryKey: ["GetPoolDetails"] });
      queryClient.invalidateQueries({ queryKey: ["GetAuditLog"] });
      queryClient.invalidateQueries({ queryKey: ["GetWorkflowInstances"] });
    },
  });
}
