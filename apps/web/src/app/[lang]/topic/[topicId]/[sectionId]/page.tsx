import { SectionContent } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Section } from "@workspace/types";
import React from "react";


export default async function Page({
  params,
}: PageCustomProps<{ sectionId: string, topicId: string }>) {
  const { sectionId, topicId, lang } = await params;
  
  const response = await fetch(
    `${BASE_BACKEND_API}${BackendEndpoints.GET_SECTIONS_BY_ID.replace("{topicId}", topicId).replace("{sectionId}", sectionId)}`,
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
  const data = result.data as Section;
 if (!data) {
    return null;
  }

  return <SectionContent data={data} />;
}
