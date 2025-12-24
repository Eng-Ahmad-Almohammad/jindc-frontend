import { LandingTopic } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Topic } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string }>) {
  const { topicId, lang } = await params;

  const response = await fetch(
    `${BASE_BACKEND_API}${BackendEndpoints.GET_TOPIC_BY_ID.replace("{id}", topicId)}`,
    {
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": lang,
      },
    },
  );

  if (!response.ok) {
    return null;
  }

  const result = await response.json();
  const data = result.data as Topic;

  if (!data) {
    return null;
  }

  return <LandingTopic topics={data} />;
}
