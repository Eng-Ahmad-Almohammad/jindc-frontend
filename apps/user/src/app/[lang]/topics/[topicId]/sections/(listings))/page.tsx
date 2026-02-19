import { apiGet } from "@/api";
import { AddSectionComponent, SectionsListings } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Topic } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId, lang } = await params;

  const topic = await apiGet<Topic>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_TOPIC_BY_ID_ADMIN,
    lang,
    endpointReplacements: {
      TOPIC_ID: topicId,
    },
  });

  return (
    <section className="flex flex-col gap-4">
      <AddSectionComponent topic={topic?.data} />
      <SectionsListings topic={topic?.data} />
    </section>
  );
}
