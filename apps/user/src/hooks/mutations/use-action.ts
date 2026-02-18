"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolAssignmentResponse } from "@workspace/types";

export type TakeActionBody = {
  action_id: string;
  notes?: string;
};

export type UseTakeActionParams = {
  instanceId: string;
  action_id: string;
  notes?: string;
};

export function useTakeAction() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      instanceId,
      action_id,
      notes,
    }: UseTakeActionParams) => {
      const body: TakeActionBody = { action_id };
      if (notes !== undefined && notes !== "") body.notes = notes;

      const response = await apiPost<
        ReviewPoolAssignmentResponse,
        TakeActionBody
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.POST_ASSIGNED_ACTION,
        lang,
        endpointReplacements: { INSTANCE_ID: instanceId },
        body,
      });

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPool"] });
      queryClient.invalidateQueries({ queryKey: ["GetPoolDetails"] });
    },
  });
}
