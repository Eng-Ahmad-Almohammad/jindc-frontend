import { apiGet } from "@/api";
import { AddFolderComponent, FoldersListings } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { PageCustomProps, Section } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ topicId: string; sectionId: string }>) {
  const { topicId, sectionId, lang } = await params;

  const section = await apiGet<Section>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_SECTION_BY_ID_ADMIN,
    lang,
    endpointReplacements: {
      SECTION_ID: sectionId,
    },
  });

  return (
    <section className="flex flex-col gap-4">
      <AddFolderComponent section={section?.data} />
      <FoldersListings topicId={topicId} sectionId={sectionId} />
    </section>
  );
}
