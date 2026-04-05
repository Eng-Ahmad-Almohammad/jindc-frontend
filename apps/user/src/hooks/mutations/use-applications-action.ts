"use client";

import { downloadOutputAttachmentBlobBytes } from "@/actions/download-output-attachment";
import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolAssignmentResponse } from "@workspace/types";
import { fileNameFromApplicationDownloadPath } from "@workspace/utils";

async function downloadAttachmentAsFile(
  href: string,
  lang: string,
): Promise<File> {
  const result = await downloadOutputAttachmentBlobBytes(href, lang);
  if (!result.ok) {
    throw new Error(result.message);
  }
  const copy = Uint8Array.from(result.bytes);
  const blob = new Blob([copy], { type: result.contentType });
  const filename = fileNameFromApplicationDownloadPath(href) || "attachment";
  return new File([blob], filename, { type: result.contentType });
}

export type ApplicationsActionBody = {
  action_id: string;
  notes?: string;
  directorate_id?: string;
  department_id?: string;
  output_text?: string;
  output_attachments?: File[];
  output_existing_attachments?: string[];
  filled_excel_files?: File[];
};

export type UseApplicationsActionParams = {
  instanceId: string;
  action_id: string;
  notes?: string;
  directorate_id?: string;
  department_id?: string;
  output_text?: string;
  output_attachments?: File[];
  output_existing_attachments?: string[];
  filled_excel_files?: File[];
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
      output_existing_attachments,
      filled_excel_files,
    }: UseApplicationsActionParams) => {
      const hasFiles = (output_attachments?.length ?? 0) > 0;
      const hasExisting = (output_existing_attachments?.length ?? 0) > 0;
      const hasFilledExcelFiles = (filled_excel_files?.length ?? 0) > 0;

      if (hasFiles || hasExisting || hasFilledExcelFiles) {
        const formData = new FormData();
        formData.append("action_id", action_id);
        if (notes !== undefined && notes !== "") formData.append("notes", notes);
        if (directorate_id !== undefined && directorate_id !== "")
          formData.append("directorate_id", directorate_id);
        if (department_id !== undefined && department_id !== "")
          formData.append("department_id", department_id);
        if (output_text !== undefined && output_text !== "")
          formData.append("output_text", output_text);
        if (output_existing_attachments?.length) {
          const existingFiles = await Promise.all(
            output_existing_attachments
              .filter(Boolean)
              .map((href) => downloadAttachmentAsFile(href, lang)),
          );
          existingFiles.forEach((file) => {
            formData.append("output_attachments", file);
          });
        }
        output_attachments?.forEach((file) => {
          formData.append("output_attachments", file);
        });

        filled_excel_files?.forEach((file) => {
          formData.append("filled_excel_files", file);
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
      if (filled_excel_files?.length) body.filled_excel_files = filled_excel_files;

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
      queryClient.invalidateQueries({ queryKey: ["GetWorkflowInstances"] });
    },
  });
}
