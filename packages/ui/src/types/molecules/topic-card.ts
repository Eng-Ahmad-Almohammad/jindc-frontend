import { CardProps } from "@heroui/react";

export type TopicCardProps = CardProps & {
  title: string;
  description?: string | null;
  actions?: React.ReactNode;
};
