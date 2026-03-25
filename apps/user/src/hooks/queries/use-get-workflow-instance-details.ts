"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolDetail } from "@workspace/types";

/** Normalizes workflow instance API response to ReviewPoolDetail shape. */
function normalizeWorkflowInstanceResponse(
  response: CustomResponse<unknown>,
): CustomResponse<ReviewPoolDetail> {
  const raw = response?.data as Record<string, unknown> | null | undefined;
  if (!raw || typeof raw !== "object") {
    return { ...response, data: null } as CustomResponse<ReviewPoolDetail>;
  }
  const instance =
    (typeof raw.data === "object" && raw.data != null
      ? raw.data
      : raw) as Record<string, unknown>;
  const normalized: ReviewPoolDetail = {
    id: String(instance.id ?? ""),
    workflow: instance.workflow as string | undefined,
    workflow_version: instance.workflow_version as number | undefined,
    current_step: instance.current_step as string | undefined,
    status: String(instance.status ?? ""),
    assigned_to: instance.assigned_to as string | null | undefined,
    assignment_status: instance.assignment_status as "unassigned" | "assigned",
    assigned_at: (instance.assigned_at as string | null) ?? null,
    submitted_by: instance.submitted_by as string | null | undefined,
    submitted_at: (instance.submitted_at as string | null) ?? null,
    started_at: (instance.started_at as string | null) ?? null,
    completed_at: (instance.completed_at as string | null) ?? null,
    published_at: (instance.published_at as string | null) ?? null,
    content_type: String(instance.content_type ?? ""),
    content_type_display: String(instance.content_type_display ?? ""),
    object_id: String(instance.object_id ?? ""),
    content_object_detail:
      (instance.content_object_detail as Record<string, unknown>) ?? null,
    notes: (instance.notes as ReviewPoolDetail["notes"]) ?? [],
    last_activity: (instance.last_activity as string | null) ?? null,
    available_actions: instance.available_actions as
      | ReviewPoolDetail["available_actions"]
      | undefined,
  };
  return { ...response, data: normalized } as CustomResponse<ReviewPoolDetail>;
}

/** Fetches a single workflow instance's details from /workflow/instances/INSTANCE_ID/ */
export function useGetWorkflowInstanceDetails({
  id,
  enabled = true,
}: {
  id: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<ReviewPoolDetail>>({
    queryKey: ["GetWorkflowInstanceDetails", id],
    enabled: Boolean(id) && enabled,
    queryFn: async () => {
      const response = await apiGet<unknown>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_INSTANCE_DETAILS,
        lang,
        endpointReplacements: { INSTANCE_ID: id },
      });

      return normalizeWorkflowInstanceResponse(response);
    },
  });
}
