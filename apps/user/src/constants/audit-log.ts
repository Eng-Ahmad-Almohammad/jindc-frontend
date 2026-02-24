/** Tailwind class for audit log timeline dot by action_type (project colors: primary/green-1, green-3, orange-1, gray-1). */
export const AUDIT_LOG_DOT_COLORS: Record<string, string> = {
  workflow_started: "bg-primary",
  assigned: "bg-green-3",
  released: "bg-gray-1",
  step_completed: "bg-green-3",
  step_started: "bg-primary",
  step_failed: "bg-orange-1",
  note_added: "bg-orange-1",
  return_to_submitter: "bg-orange-1",
};

export const DEFAULT_AUDIT_LOG_DOT_CLASS = "bg-gray-1";
