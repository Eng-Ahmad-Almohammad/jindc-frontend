import { AUDIT_LOG_DOT_COLORS, DEFAULT_AUDIT_LOG_DOT_CLASS } from "@/constants";
import type { WorkflowAuditLogEntry } from "@workspace/types";

export function getAuditLogDotClassName(actionType: string): string {
  return AUDIT_LOG_DOT_COLORS[actionType] ?? DEFAULT_AUDIT_LOG_DOT_CLASS;
}

export function getAuditLogActionLabel(
  entry: WorkflowAuditLogEntry,
  labels: Record<string, string>,
  lang: "en" | "ar",
): string {
  if (
    entry.action_type === "step_completed" &&
    (entry.action_name_ar ?? entry.action_name_en)
  ) {
    return lang === "ar"
      ? (entry.action_name_ar ?? entry.action_name_en ?? "")
      : (entry.action_name_en ?? entry.action_name_ar ?? "");
  }
  return (
    labels[entry.action_type] ?? entry.action_type_display ?? entry.action_type
  );
}
