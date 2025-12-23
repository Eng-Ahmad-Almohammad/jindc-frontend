import { TopicDetails } from "@/components";
import { Topic, PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId } = await params;

  // const topic = await apiGet<MainTopic | null>({
  //   baseUrl: BASE_BACKEND_API,
  //   lang: lang,
  //   endpoint: BackendEndpoints.GET_TOPIC_DETAILS,
  //   endpointReplacements: {
  //     ID: id,
  //   },
  // });

  return (
    <TopicDetails
      topic={
        {
          id: topicId,
        } as Topic
      }
    />
  );
}
