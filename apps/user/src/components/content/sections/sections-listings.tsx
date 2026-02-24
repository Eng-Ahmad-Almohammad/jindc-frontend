"use client";

import { isAuthorized } from "@/auth";
import { ContentCardActions } from "@/components";
import { useGetTopicSections } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { ContentCard, UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo } from "react";

export function SectionsListings({ topic }: { topic?: Topic | null }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();

  const { data, isPending, isRefetching } = useGetTopicSections({
    topicId: topic?.id as string,
  });

  const { noSections } = locale.user.topics;

  const { canWriteSection, canReadSection } = useMemo(
    () => ({
      canWriteSection: isAuthorized({
        permissions: ["content.contentnode.write_contentnode"],
        permissionsMatrix,
      }),
      canReadSection: isAuthorized({
        permissions: ["content.contentnode.read_contentnode"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadSection && !canWriteSection) return <UnauthorizedAlert />;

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
            canWriteSection && (
              <ContentCardActions
                resource={section}
                resourceType="section"
                parent={topic?.id as string}
              />
            )
          }
          isPressable
          className="min-h-32"
          onPress={() =>
            push({
              href: UserRoutes.SECTION_FOLDERS_PAGE.replace(
                "TOPIC_ID",
                topic?.id as string,
              ).replace("SECTION_ID", section?.id || ""),
            })
          }
        />
      ))}
    </menu>
  );
}
