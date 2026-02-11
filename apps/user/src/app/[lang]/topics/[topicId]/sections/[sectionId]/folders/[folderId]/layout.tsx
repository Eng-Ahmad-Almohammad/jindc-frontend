import { FolderDetailsLayout } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { Folder, LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{
  topicId: string;
  sectionId: string;
  folderId: string;
}>) {
  const { folderId, topicId, sectionId, lang } = await params;

  const folder = await apiGet<Folder | null>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_FOLDER_DETAILS,
    endpointReplacements: {
      TOPIC_ID: topicId,
      SECTION_ID: sectionId,
      FOLDER_ID: folderId,
    },
  });

  return (
    <FolderDetailsLayout folder={folder?.data ?? null}>
      {children}
    </FolderDetailsLayout>
  );
}
