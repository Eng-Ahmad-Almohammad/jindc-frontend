import { SectionContent } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Section } from "@workspace/types";
import React from "react";
import { apiGet } from "@workspace/api";


export default async function Page({
  params,
}: PageCustomProps<{ sectionId: string, topicId: string }>) {
  const { sectionId, topicId, lang } = await params;
  
  const response = await apiGet<Section>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_SECTIONS_BY_ID,
    lang,
    endpointReplacements: {
      TOPIC_ID: topicId,
      SECTION_ID: sectionId,
    },
  });
  

  return <SectionContent data={response?.data} />;
}
