"use client";

import { Chip } from "@heroui/react";
import {
  ApplicationStatusChipProps,
  useApplicationStatusChipsMappers,
} from "@workspace/ui";
import React from "react";

/**
 * Renders a colored chip displaying the localized application status.
 */
export function ApplicationStatusChip({
  status,
  ...props
}: ApplicationStatusChipProps) {
  const { color, content } = useApplicationStatusChipsMappers({ status });

  if (!status) return null;

  return (
    <Chip color={color} size="sm" variant="flat" {...props}>
      {content}
    </Chip>
  );
}
