import { CardProps } from "@heroui/react";

export type TopicCardProps = CardProps & {
  title?: string | null;
  description?: string | null;
  actions?: React.ReactNode;
};
