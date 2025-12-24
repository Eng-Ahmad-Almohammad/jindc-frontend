"use client";

import { Chip } from "@heroui/react";
import { TopicChipProps, useChipsMappers } from "@workspace/ui";
import React from "react";

export function TopicChip({ type, ...props }: TopicChipProps) {
  const { color, content } = useChipsMappers({ type });

  return (
    <Chip color={color} size="sm" variant="flat" {...props}>
      {content}
    </Chip>
  );
}
