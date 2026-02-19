"use client";

import { Chip } from "@heroui/react";
import {
  ContentNodeChipProps,
  useContentNodeChipsMappers,
} from "@workspace/ui";
import React from "react";

export function ContentNodeChip({ type, ...props }: ContentNodeChipProps) {
  const { color, content } = useContentNodeChipsMappers({ type });

  if (!type) return null;

  return (
    <Chip color={color} size="sm" variant="flat" {...props}>
      {content}
    </Chip>
  );
}
