"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { useParams } from "next/navigation";

type PublishContentParams = {
  resourceType: "topic" | "section" | "folder";
  resourceId: string;
};

const endpointByType = {
  topic: BackendEndpoints.UPDATE_TOPIC,
  section: BackendEndpoints.UPDATE_SECTION,
  folder: BackendEndpoints.UPDATE_FOLDER,
} as const;

/**
 * Mutation hook that publishes a topic, section, or folder by PATCHing is_published: true.
 * Uses URL params topicId and sectionId for section/folder endpoint replacements.
 */
export function usePublishContent() {
  const { lang } = useI18n();
  const { topicId, sectionId } = useParams();

  return useMutation({
    mutationFn: async ({
      resourceType,
      resourceId,
    }: PublishContentParams): Promise<CustomResponse<unknown>> => {
      const endpoint = endpointByType[resourceType];

      const endpointReplacements: Record<string, string> =
        resourceType === "topic"
          ? { TOPIC_ID: resourceId }
          : resourceType === "section"
            ? { TOPIC_ID: (topicId as string) || "", SECTION_ID: resourceId }
            : {
                TOPIC_ID: (topicId as string) || "",
                SECTION_ID: (sectionId as string) || "",
                FOLDER_ID: resourceId,
              };

      const response = await apiPatch<
        CustomResponse<unknown>,
        { is_published: boolean }
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint,
        lang,
        endpointReplacements,
        body: { is_published: true },
      });

      return response;
    },
  });
}
