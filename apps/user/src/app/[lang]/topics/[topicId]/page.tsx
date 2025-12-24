import { TopicDetails } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Topic } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { lang, topicId } = await params;

  const topic = await apiGet<Topic | null>({
    baseUrl: BASE_BACKEND_API,
    lang: lang,
    endpoint: BackendEndpoints.GET_TOPIC_DETAILS,
    endpointReplacements: {
      TOPIC_ID: topicId,
    },
  });

  return <TopicDetails topic={topic?.data} />;
}
