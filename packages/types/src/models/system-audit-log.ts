/** Actor on a system audit log entry (list or detail). */
export interface SystemAuditLogActor {
  id: string;
  full_name: string;
  email: string;
}

/**
 * System audit log row from GET /audit/ (fields may be partial on list vs detail).
 */
export interface SystemAuditLog {
  id: string;
  timestamp: string;
  actor: SystemAuditLogActor | null;
  action: string;
  module: string;
  module_display: string;
  result: string;
  content_type: number | null;
  content_type_model: string | null;
  object_id: string;
  source_ip: string | null;
  user_agent?: string | null;
  data_before?: Record<string, unknown>;
  data_after?: Record<string, unknown>;
  additional_data?: Record<string, unknown>;
}
