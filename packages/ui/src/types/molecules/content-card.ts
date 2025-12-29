import { CardProps } from "@heroui/react";
import { Folder, Section, Topic } from "@workspace/types";
import { ReactNode } from "react";

export type ContentCardProps = Omit<CardProps, "resource"> & {
  resource?: Topic | Folder | Section;
  resourceType: "topic" | "section" | "folder";
  actions?: ReactNode;
};
