import { apiGet } from "@/api";
import { SectionDetailsLayout } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { LayoutCustomProps, Section } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{ sectionId: string }>) {
  const { sectionId, lang } = await params;

  const section = await apiGet<Section | null>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_SECTION_DETAILS_ADMIN,
    endpointReplacements: {
      SECTION_ID: sectionId,
    },
  });

  return (
    <SectionDetailsLayout section={section?.data ?? null}>
      {children}
    </SectionDetailsLayout>
  );
}
