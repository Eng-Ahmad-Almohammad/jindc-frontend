import { SectionDetails } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, TopicSection } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ sectionId: string; topicId: string }>) {
  const { lang, sectionId, topicId } = await params;

  const section = await apiGet<TopicSection | null>({
    baseUrl: BASE_BACKEND_API,
    lang: lang,
    endpoint: BackendEndpoints.GET_SECTION_DETAILS,
    endpointReplacements: {
      SECTION_ID: sectionId,
      TOPIC_ID: topicId,
    },
  });

  return <SectionDetails section={section?.data} />;
}
