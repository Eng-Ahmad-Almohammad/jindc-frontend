"use client";

import { ChipProps } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import type { ApplicationStatusChipProps } from "../../types/atoms/application-status-chip";

/**
 * Maps application status to chip color and localized label.
 */
export function useApplicationStatusChipsMappers({
  status,
}: ApplicationStatusChipProps): {
  color: ChipProps["color"];
  content: string;
} {
  const { locale } = useI18n();
  const statuses = locale?.web?.applications?.myApplications?.statuses;

  if (!status || !statuses) {
    return { color: "default", content: status ?? "-" };
  }

  const statusConfig: Record<
    string,
    { color: ChipProps["color"]; key: keyof typeof statuses }
  > = {
    draft: { color: "default", key: "draft" },
    submitted: { color: "warning", key: "submitted" },
    active: { color: "primary", key: "active" },
    paused: { color: "warning", key: "paused" },
    completed: { color: "success", key: "completed" },
    cancelled: { color: "danger", key: "cancelled" },
    rejected: { color: "danger", key: "rejected" },
    failed: { color: "danger", key: "failed" },
    archived: { color: "default", key: "archived" },
  };

  const config = statusConfig[status];
  if (!config) return { color: "default", content: status };

  return {
    color: config.color,
    content: statuses[config.key] ?? status,
  };
}
