import { SectionTrendingKpisTab } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ sectionId: string; topicId: string }>) {
  const { sectionId } = await params;

  return <SectionTrendingKpisTab sectionId={sectionId} />;
}

