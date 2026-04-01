import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
}: LayoutCustomProps<{
  topicId: string;
  sectionId: string;
  folderId: string;
}>) {
  return <>{children}</>;
}
