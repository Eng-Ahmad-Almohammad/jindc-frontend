import { AddSectionComponent, SectionsListings } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId } = await params;

  return (
    <section className="flex flex-col gap-4">
      <AddSectionComponent />
      <SectionsListings topicId={topicId} />
    </section>
  );
}
