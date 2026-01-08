import { PopulationClock } from "@/components";
import { CityCode } from "@/types";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ id: string }>) {
  const { id } = await params;

  return <PopulationClock cityId={id as CityCode} />;
}
