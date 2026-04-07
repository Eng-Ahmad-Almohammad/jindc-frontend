"use client";

import { apiDelete, apiPatch, apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { ContentSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic, TopicMetadata } from "@workspace/types";
import { useParams } from "next/navigation";

export function useContentProcess() {
  const { lang } = useI18n();
  const { topicId, sectionId } = useParams();

  return useMutation({
    mutationFn: async ({
      data,
      resourceId,
      resourceMetadataId,
      resourceType,
      processType,
      parent,
    }: {
      data: Partial<ContentSchema>;
      resourceId?: string;
      resourceMetadataId?: string;
      resourceType: "topic" | "section" | "folder";
      processType: "create" | "update" | "delete";
      parent?: string;
    }) => {
      const endpointMapping = {
        topic: {
          create: BackendEndpoints.CREATE_TOPIC_ADMIN,
          update: BackendEndpoints.UPDATE_TOPIC_ADMIN,
          delete: BackendEndpoints.DELETE_TOPIC_ADMIN,
        },
        section: {
          create: BackendEndpoints.CREATE_SECTION_ADMIN,
          update: BackendEndpoints.UPDATE_SECTION_ADMIN,
          delete: BackendEndpoints.DELETE_SECTION_ADMIN,
        },
        folder: {
          create: BackendEndpoints.CREATE_FOLDER_ADMIN,
          update: BackendEndpoints.UPDATE_FOLDER_ADMIN,
          delete: BackendEndpoints.DELETE_FOLDER_ADMIN,
        },
      };

      const endpointMetadataMapping = {
        topic: {
          create: BackendEndpoints.CREATE_TOPIC_METADATA_ADMIN,
          update: BackendEndpoints.UPDATE_TOPIC_METADATA_ADMIN,
        },
        section: {
          create: BackendEndpoints.CREATE_SECTION_METADATA_ADMIN,
          update: BackendEndpoints.UPDATE_SECTION_METADATA_ADMIN,
        },
        folder: {
          create: BackendEndpoints.CREATE_FOLDER_METADATA_ADMIN,
          update: BackendEndpoints.UPDATE_FOLDER_METADATA_ADMIN,
        },
      };

      const endpoint = endpointMapping[resourceType][processType];

      const endpointMetadata = endpointMetadataMapping[resourceType];

      const endpointReplacements = {
        TOPIC_ID: (topicId as string) || "",
        SECTION_ID: (sectionId as string) || "",
        [resourceType.toUpperCase() + "_ID"]: resourceId || "",
      };

      const endpointMetadataReplacements: Record<string, string> = {};

      if (processType === "delete") {
        const response = await apiDelete<{ success: boolean }>({
          baseUrl: BASE_BACKEND_API,
          endpoint,
          lang,
          endpointReplacements,
        });

        return response;
      } else {
        const response = await (processType === "update" ? apiPatch : apiPost)<
          Topic,
          Partial<ContentSchema & { parent?: string }>
        >({
          baseUrl: BASE_BACKEND_API,
          endpoint,
          lang,
          body: {
            ...data,
            parent,
          },
          endpointReplacements,
        });

        if (response?.success && data?.metadata) {
          endpointMetadataReplacements[resourceType.toUpperCase() + "_ID"] =
            response.data?.id || "";
        }

        if (data?.metadata) {
          if (resourceMetadataId) {
            endpointMetadataReplacements["METADATA_ID"] = resourceMetadataId;
          }

          await (resourceMetadataId ? apiPatch : apiPost)<
            TopicMetadata,
            TopicMetadata
          >({
            baseUrl: BASE_BACKEND_API,
            endpoint:
              endpointMetadata[resourceMetadataId ? "update" : "create"],
            lang,
            body: data.metadata,
            endpointReplacements: {
              ...endpointReplacements,
              ...endpointMetadataReplacements,
            },
          });
        }

        return response;
      }
    },
  });
}
