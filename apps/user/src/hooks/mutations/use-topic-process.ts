"use client";

import { BASE_BACKEND_API } from "@/constants";
import { TopicSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiDelete, apiPatch, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { useParams } from "next/navigation";

export function useTopicProcess() {
  const { lang } = useI18n();
  const { topicId, sectionId } = useParams();

  return useMutation({
    mutationFn: async ({
      data,
      resourceId,
      resourceType,
      processType,
    }: {
      data: Partial<TopicSchema>;
      resourceId?: string;
      resourceType: "topic" | "section" | "folder";
      processType: "create" | "update" | "delete";
    }) => {
      const endpointMapping = {
        topic: {
          create: BackendEndpoints.CREATE_TOPIC,
          update: BackendEndpoints.UPDATE_TOPIC,
          delete: BackendEndpoints.DELETE_TOPIC,
        },
        section: {
          create: BackendEndpoints.CREATE_SECTION,
          update: BackendEndpoints.UPDATE_SECTION,
          delete: BackendEndpoints.DELETE_SECTION,
        },
        folder: {
          create: BackendEndpoints.CREATE_FOLDER,
          update: BackendEndpoints.UPDATE_FOLDER,
          delete: BackendEndpoints.DELETE_FOLDER,
        },
      };

      const endpoint = endpointMapping[resourceType][processType];

      const endpointReplacements = {
        TOPIC_ID: (topicId as string) || "",
        SECTION_ID: (sectionId as string) || "",
        [resourceType.toUpperCase() + "_ID"]: resourceId || "",
      };

      if (processType === "delete") {
        return await apiDelete<{ success: boolean }>({
          baseUrl: BASE_BACKEND_API,
          endpoint,
          lang,
          endpointReplacements,
        });
      } else {
        return await (processType === "update" ? apiPatch : apiPost)<
          Topic,
          Partial<TopicSchema>
        >({
          baseUrl: BASE_BACKEND_API,
          endpoint,
          lang,
          body: data,
          endpointReplacements,
        });
      }
    },
  });
}
