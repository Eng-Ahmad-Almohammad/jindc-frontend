import { LandingTopic } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Topic } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId, lang } = await params;

  const response = await apiGet<Topic>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_TOPIC_BY_ID,
    lang,
    endpointReplacements: {
      TOPIC_ID: topicId,
    },
  });
console.log('response',response)
 
  return <LandingTopic topic={response?.data} />;
}
