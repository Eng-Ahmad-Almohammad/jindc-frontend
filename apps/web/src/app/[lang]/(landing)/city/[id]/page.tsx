import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ id: string }>) {
  const { id } = await params;

  return <section className="w-full flex flex-col">clock for: {id}</section>;
}
