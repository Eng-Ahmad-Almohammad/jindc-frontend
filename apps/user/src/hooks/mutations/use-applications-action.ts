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
  directorate_id?: string;
  department_id?: string;
  output_text?: string;
  output_attachments?: File[];
};

export type UseApplicationsActionParams = {
  instanceId: string;
  action_id: string;
  notes?: string;
  directorate_id?: string;
  department_id?: string;
  output_text?: string;
  output_attachments?: File[];
};

export function useApplicationsAction() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      instanceId,
      action_id,
      notes,
      directorate_id,
      department_id,
      output_text,
      output_attachments,
    }: UseApplicationsActionParams) => {
      const hasFiles = (output_attachments?.length ?? 0) > 0;

      if (hasFiles) {
        const formData = new FormData();
        formData.append("action_id", action_id);
        if (notes !== undefined && notes !== "") formData.append("notes", notes);
        if (directorate_id !== undefined && directorate_id !== "")
          formData.append("directorate_id", directorate_id);
        if (department_id !== undefined && department_id !== "")
          formData.append("department_id", department_id);
        if (output_text !== undefined && output_text !== "")
          formData.append("output_text", output_text);
        output_attachments?.forEach((file) => {
          formData.append("output_attachments", file);
        });

        const response = await apiPost<
          ReviewPoolAssignmentResponse,
          FormData
        >({
          baseUrl: BASE_BACKEND_API,
          endpoint: BackendEndpoints.POST_APPLICATIONS_ACTION,
          lang,
          endpointReplacements: { INSTANCE_ID: instanceId },
          body: formData,
          isFormData: true,
        });

        return response;
      }

      const body: ApplicationsActionBody = { action_id };
      if (notes !== undefined && notes !== "") body.notes = notes;
      if (directorate_id !== undefined && directorate_id !== "")
        body.directorate_id = directorate_id;
      if (department_id !== undefined && department_id !== "")
        body.department_id = department_id;
      if (output_text !== undefined && output_text !== "")
        body.output_text = output_text;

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
