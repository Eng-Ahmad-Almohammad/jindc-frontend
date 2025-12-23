import { SectionDetails } from "@/components";
import { PageCustomProps, TopicSection } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ sectionId: string }>) {
  const { sectionId } = await params;

  // const topic = await apiGet<MainTopic | null>({
  //   baseUrl: BASE_BACKEND_API,
  //   lang: lang,
  //   endpoint: BackendEndpoints.GET_TOPIC_DETAILS,
  //   endpointReplacements: {
  //     ID: sectionId,
  //   },
  // });

  return (
    <SectionDetails
      section={
        {
          id: sectionId,
        } as TopicSection
      }
    />
  );
}
