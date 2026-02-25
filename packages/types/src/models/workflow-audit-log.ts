/**
 * Workflow Audit Log types per Workflow Audit Log API.
 * content_type is case-insensitive: kpi, kpiwithtrends, dataset, dashboard, contentnode (topic, section, folder).
 */
export type WorkflowAuditLogContentType =
  | "kpi"
  | "kpiwithtrends"
  | "dataset"
  | "dashboard"
  | "contentnode"
  | "topic"
  | "section"
  | "folder";

export interface WorkflowAuditLogEntry {
  id: string;
  action_type: string;
  action_type_display: string;
  actor: string | null;
  actor_name: string | null;
  actor_email: string | null;
  action_execution: string | null;
  action_name_en: string | null;
  action_name_ar: string | null;
  action_execution_type: string | null;
  action_execution_type_display: string | null;
  action_execution_status: string | null;
  action_execution_status_display: string | null;
  target_step: string | null;
  step_name_en: string | null;
  step_name_ar: string | null;
  next_step_name_en: string | null;
  next_step_name_ar: string | null;
  notes: string;
  timestamp: string;
  additional_data: Record<string, unknown>;
  is_actor_submitter: boolean;
}

export interface WorkflowAuditLogResponse {
  workflow_instance_id: string;
  content_type: string;
  object_id: string;
  status: string;
  audit_logs: WorkflowAuditLogEntry[];
}
