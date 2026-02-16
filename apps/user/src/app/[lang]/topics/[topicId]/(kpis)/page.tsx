import { TopicKpisTab } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId } = await params;

  return <TopicKpisTab topicId={topicId} />;
}
