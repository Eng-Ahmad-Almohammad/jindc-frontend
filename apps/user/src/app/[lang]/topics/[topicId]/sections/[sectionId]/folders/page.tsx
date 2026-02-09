import { FoldersListings } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string; sectionId: string }>) {
  const { topicId, sectionId } = await params;

  return <FoldersListings topicId={topicId} sectionId={sectionId} />;
}
