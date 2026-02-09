import { SectionDashboardsTab } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ sectionId: string }>) {
  const { sectionId } = await params;

  return <SectionDashboardsTab sectionId={sectionId} />;
}
