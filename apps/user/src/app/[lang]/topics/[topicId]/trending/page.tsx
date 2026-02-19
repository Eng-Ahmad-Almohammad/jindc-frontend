import { apiGet } from "@/api";
import { TopicTrendingKpisTab } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Topic } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId, lang } = await params;

  const topic = await apiGet<Topic | null>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_TOPIC_DETAILS_ADMIN,
    endpointReplacements: {
      TOPIC_ID: topicId,
    },
  });

  return <TopicTrendingKpisTab topic={topic?.data ?? null} />;
}
