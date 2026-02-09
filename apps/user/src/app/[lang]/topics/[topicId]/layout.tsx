import { TopicDetailsLayout } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { LayoutCustomProps, Topic } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{ topicId: string }>) {
  const { topicId, lang } = await params;

  const topic = await apiGet<Topic | null>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_TOPIC_DETAILS,
    endpointReplacements: {
      TOPIC_ID: topicId,
    },
  });

  return (
    <TopicDetailsLayout topic={topic?.data ?? null}>
      {children}
    </TopicDetailsLayout>
  );
}
