"use client";

import { ChipProps } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { WorkflowStatusChipProps } from "@workspace/ui";

export function useWorkflowChipsMappers({ status }: WorkflowStatusChipProps): {
  color: ChipProps["color"];
  content: string;
} {
  const { locale } = useI18n();
  const { workflowStatus } = locale.common.global;

  if (status === "submitted")
    return {
      color: "warning",
      content: workflowStatus?.submitted,
    };

  if (status === "active")
    return {
      color: "primary",
      content: workflowStatus?.published,
    };

  if (status === "completed")
    return {
      color: "success",
      content: workflowStatus?.underReview,
    };

  if (status === "cancelled")
    return {
      color: "danger",
      content: workflowStatus?.rejected,
    };

  if (status === "draft")
    return {
      color: "default",
      content: workflowStatus?.draft,
    };

  return {
    color: "default",
    content: "",
  };
}
