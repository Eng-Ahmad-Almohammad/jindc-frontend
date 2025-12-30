"use client";

import { useGetSectionFolders } from "@/hooks";
import { Button, Skeleton, useDisclosure } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";
import {
  BreadcrumbsComponent,
  ContentCard,
  HeroCard,
  TopicChip,
} from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

import { TopicCardActions } from "./topic-card-actions";
import { TopicModal } from "./topic-modal";

export function SectionDetails({ section }: { section?: Section | null }) {
  const { locale, lang } = useI18n();
  const { topicId, sectionId } = useParams();
  const createFolderDisclosure = useDisclosure();
  const { data, isPending, isRefetching } = useGetSectionFolders({
    topicId: topicId as string,
    sectionId: sectionId as string,
  });

  const { mainTopics, mainTopic, folders, addNewFolder, noFolders } =
    locale.user.topics;

  const { sectionName, sectionDescription, LucideIcon } = useMemo(() => {
    return {
      sectionName: localize({ key: "name", lang, object: section }) || "",
      sectionDescription:
        localize({ key: "description", lang, object: section }) || "",
      LucideIcon:
        getLucideIconComponent(section?.topic_metadata?.icon || "") || null,
    };
  }, [section, lang]);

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
          {LucideIcon && <LucideIcon className="size-5" />}
          <h1 className="text-start font-bold text-lg">{sectionName}</h1>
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
          <ContentCard
            key={folder?.id}
            resource={folder}
            resourceType="folder"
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
