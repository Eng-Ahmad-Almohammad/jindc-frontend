/** Tailwind class for audit log timeline dot by action_type. */
export const AUDIT_LOG_DOT_COLORS: Record<string, string> = {
  workflow_started: "bg-success",
  assigned: "bg-secondary",
  released: "bg-default-400",
  step_completed: "bg-secondary",
  step_started: "bg-primary",
  step_failed: "bg-danger",
  note_added: "bg-warning",
  return_to_submitter: "bg-warning",
};

export const DEFAULT_AUDIT_LOG_DOT_CLASS = "bg-default-400";
