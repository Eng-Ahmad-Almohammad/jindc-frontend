"use client";

import { ChipProps } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { ContentNodeChipProps } from "@workspace/ui";

export function useContentNodeChipsMappers({ type }: ContentNodeChipProps): {
  color: ChipProps["color"];
  content: string;
} {
  const { locale } = useI18n();
  const { chips } = locale.user.topics;

  if (type === "topic") {
    return {
      color: "success",
      content: chips?.mainTopic,
    };
  }

  if (type === "section") {
    return {
      color: "warning",
      content: chips?.subTopic,
    };
  }

  if (type === "folder") {
    return {
      color: "danger",
      content: chips?.folder,
    };
  }

  return {
    color: "default",
    content: "",
  };
}
