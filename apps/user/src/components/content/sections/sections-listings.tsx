"use client";

import { ContentCardActions } from "@/components";
import { useGetTopicSections } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { ContentCard } from "@workspace/ui";
import React from "react";

export function SectionsListings({ topicId }: { topicId: string }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { data, isPending, isRefetching } = useGetTopicSections({
    topicId,
  });
  const { noSections } = locale.user.topics;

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
        <p className="text-center text-gray-500 col-span-full">{noSections}</p>
      )}

      {data?.data?.results?.map((section) => (
        <ContentCard
          key={section?.id}
          resource={section}
          resourceType="section"
          actions={
            <ContentCardActions resource={section} resourceType="section" />
          }
          isPressable
          className="min-h-32"
          onPress={() =>
            push({
              href: UserRoutes.SECTION_DETAILS_PAGE.replace(
                "TOPIC_ID",
                topicId,
              ).replace("SECTION_ID", section?.id || ""),
            })
          }
        />
      ))}
    </menu>
  );
}
