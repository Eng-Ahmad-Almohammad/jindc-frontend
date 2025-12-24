import { ChipProps } from "@heroui/react";

export type TopicChipType = "topic" | "section" | "folder";

export type TopicChipProps = ChipProps & {
  type: TopicChipType;
};
