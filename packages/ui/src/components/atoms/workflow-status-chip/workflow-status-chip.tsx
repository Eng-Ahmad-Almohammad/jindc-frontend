"use client";

import { Chip } from "@heroui/react";
import {
  WorkflowStatusChipProps,
  useWorkflowChipsMappers,
} from "@workspace/ui";
import React from "react";

export function WorkflowStatusChip({
  status,
  ...props
}: WorkflowStatusChipProps) {
  const { color, content } = useWorkflowChipsMappers({ status });

  if (!status) return null;

  return (
    <Chip color={color} size="sm" variant="bordered" {...props}>
      {content}
    </Chip>
  );
}
