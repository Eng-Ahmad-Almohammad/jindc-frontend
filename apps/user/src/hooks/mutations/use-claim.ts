"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolAssignmentResponse } from "@workspace/types";

/** Response data from POST claim and POST unclaim */

export type ClaimAction = "claim" | "unclaim";

export type UseClaimParams = {
  instanceId: string;
  action: ClaimAction;
};

export function useClaim() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ instanceId, action }: UseClaimParams) => {
      const response = await apiPost<ReviewPoolAssignmentResponse, null>({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          action === "unclaim"
            ? BackendEndpoints.UNCLAIM_ASSIGNED
            : BackendEndpoints.CLAIM_REVIEW_POOL,
        lang,
        endpointReplacements: { INSTANCE_ID: instanceId },
        body: undefined,
      });

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPool"] });
      queryClient.invalidateQueries({ queryKey: ["GetPoolDetails"] });
    },
  });
}
