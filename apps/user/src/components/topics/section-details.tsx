"use client";

import { useGetSectionFolders } from "@/hooks";
import { Button, Skeleton, useDisclosure } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { TopicSection } from "@workspace/types";
import {
  BreadcrumbsComponent,
  HeroCard,
  TopicCard,
  TopicChip,
} from "@workspace/ui";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";

import { TopicCardActions } from "./topic-card-actions";
import { TopicModal } from "./topic-modal";

export function SectionDetails({ section }: { section?: TopicSection | null }) {
  const { locale, lang } = useI18n();
  const { topicId, sectionId } = useParams();
  const createFolderDisclosure = useDisclosure();
  const { data, isPending, isRefetching } = useGetSectionFolders({
    topicId: topicId as string,
    sectionId: sectionId as string,
  });

  const { mainTopics, mainTopic, folders, addNewFolder, noFolders } =
    locale.user.topics;

  const sectionName = localize({ key: "name", lang, object: section }) || "";

  const sectionDescription =
    localize({ key: "description", lang, object: section }) || "";

  const crumbs = [
    { route: UserRoutes.TOPICS_PAGE, title: mainTopics },
    {
      route: UserRoutes.TOPIC_DETAILS_PAGE?.replace(
        "TOPIC_ID",
        topicId as string,
      ),
      title: mainTopic,
    },
    {
      route: UserRoutes.SECTION_DETAILS_PAGE,
      title: sectionName,
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-5">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard
        endContent={
          <Button
            size="sm"
            startContent={<Plus />}
            color="primary"
            className="ms-auto"
            onPress={createFolderDisclosure?.onOpen}
          >
            {addNewFolder}
          </Button>
        }
      >
        <div className="flex items-center gap-2">
          <h1 className="text-start">{sectionName}</h1>
          <TopicChip type="section" />
        </div>

        <p className="text-start opacity-60">{sectionDescription}</p>
      </HeroCard>

      <h2 className="text-lg font-bold mt-5">{folders}</h2>

      <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.sections }).map(
              (_, index) => (
                <Skeleton key={index} className="min-h-32 rounded-lg" />
              ),
            )}
          </>
        )}

        {data?.data?.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">{noFolders}</p>
        )}

        {data?.data?.map((folder) => (
          <TopicCard
            key={folder?.id}
            title={localize({ key: "name", lang, object: folder }) || ""}
            description={localize({
              key: "description",
              lang,
              object: folder,
            })}
            actions={
              <TopicCardActions resource={folder} resourceType="folder" />
            }
            className="min-h-32"
          />
        ))}
      </menu>

      <TopicModal
        isOpen={createFolderDisclosure?.isOpen}
        onOpenChange={createFolderDisclosure?.onOpenChange}
        onClose={createFolderDisclosure?.onClose}
        resourceType="folder"
      />
    </div>
  );
}
