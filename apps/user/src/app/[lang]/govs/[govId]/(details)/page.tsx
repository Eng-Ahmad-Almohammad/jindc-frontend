import { GovKpisPage } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ govId: string }>) {
  const { govId } = await params;

  return <GovKpisPage govId={govId} isDetailsKpi />;
}
