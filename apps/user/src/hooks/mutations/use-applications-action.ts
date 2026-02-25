"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolAssignmentResponse } from "@workspace/types";

export type ApplicationsActionBody = {
  action_id: string;
  notes?: string;
};

export type UseApplicationsActionParams = {
  instanceId: string;
  action_id: string;
  notes?: string;
};

export function useApplicationsAction() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      instanceId,
      action_id,
      notes,
    }: UseApplicationsActionParams) => {
      const body: ApplicationsActionBody = { action_id };
      if (notes !== undefined && notes !== "") body.notes = notes;

      const response = await apiPost<
        ReviewPoolAssignmentResponse,
        ApplicationsActionBody
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.POST_APPLICATIONS_ACTION,
        lang,
        endpointReplacements: { INSTANCE_ID: instanceId },
        body,
      });

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPool"] });
      queryClient.invalidateQueries({ queryKey: ["GetPoolDetails"] });
      queryClient.invalidateQueries({ queryKey: ["GetAuditLog"] });
    },
  });
}
