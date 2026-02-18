"use client";

import { ContentCardActions } from "@/components";
import { useGetSectionFolders } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { ContentCard } from "@workspace/ui";
import React from "react";

export function FoldersListings({
  topicId,
  sectionId,
}: {
  topicId: string;
  sectionId: string;
}) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { data, isPending, isRefetching } = useGetSectionFolders({
    topicId,
    sectionId,
  });
  const { noFolders } = locale.user.topics;

  return (
    <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.sections }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {data?.data?.results?.length === 0 && (
        <p className="col-span-full text-center text-gray-500">{noFolders}</p>
      )}

      {data?.data?.results?.map((folder) => (
        <ContentCard
          key={folder?.id}
          resource={folder}
          resourceType="folder"
          actions={
            <ContentCardActions resource={folder} resourceType="folder" />
          }
          isPressable
          className="min-h-32"
          onPress={() =>
            push({
              href: UserRoutes.FOLDER_DETAILS_PAGE.replace("TOPIC_ID", topicId)
                .replace("SECTION_ID", sectionId)
                .replace("FOLDER_ID", folder?.id || ""),
            })
          }
        />
      ))}
    </menu>
  );
}
