import { SectionDetailsLayout } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { LayoutCustomProps, Section } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{ sectionId: string; topicId: string }>) {
  const { sectionId, topicId, lang } = await params;

  const section = await apiGet<Section | null>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_SECTION_DETAILS,
    endpointReplacements: {
      SECTION_ID: sectionId,
      TOPIC_ID: topicId,
    },
  });

  return (
    <SectionDetailsLayout section={section?.data ?? null}>
      {children}
    </SectionDetailsLayout>
  );
}
