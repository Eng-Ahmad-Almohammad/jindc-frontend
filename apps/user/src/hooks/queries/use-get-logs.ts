"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type {
  WorkflowAuditLogContentType,
  WorkflowAuditLogResponse,
} from "@workspace/types";

/**
 * Fetches the workflow audit log for a content object.
 * GET /api/v1/workflow/audit-log/<content_type>/<object_id>/
 * Requires JWT + EMPLOYEE context. User must be submitter, assigned reviewer, or admin.
 */
export function useGetLogs({
  content_type,
  object_id,
}: {
  content_type: WorkflowAuditLogContentType;
  object_id: string;
}) {
  const { lang } = useI18n();
  console.log("content_type", content_type);
  console.log("object_id", object_id);
  return useQuery<CustomResponse<WorkflowAuditLogResponse>>({
    queryKey: ["GetAuditLog", content_type, object_id],
    queryFn: async () => {
      const response = await apiGet<WorkflowAuditLogResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AUDIT_LOG,
        lang,
        endpointReplacements: {
          CONTENT_TYPE: content_type.toLowerCase(),
          OBJECT_ID: object_id,
        },
      });

      return response;
    },
    enabled: Boolean(content_type && object_id),
  });
}
