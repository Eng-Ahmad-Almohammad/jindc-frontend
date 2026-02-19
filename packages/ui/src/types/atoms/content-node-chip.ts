import { ChipProps } from "@heroui/react";

export type ContentNodeType = "topic" | "section" | "folder";

export type ContentNodeChipProps = ChipProps & {
  type: ContentNodeType;
};
