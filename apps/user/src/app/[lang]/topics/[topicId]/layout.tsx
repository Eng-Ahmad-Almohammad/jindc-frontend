import { apiGet } from "@/api";
import { TopicDetailsLayout } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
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
    endpoint: BackendEndpoints.GET_TOPIC_DETAILS_ADMIN,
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
