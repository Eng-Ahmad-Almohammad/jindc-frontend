"use client";

import { TopicCardActions, TopicModal } from "@/components";
import { useGetTopicSections } from "@/hooks";
import { Button, Skeleton, useDisclosure } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import {
  BreadcrumbsComponent,
  ContentCard,
  HeroCard,
  TopicChip,
} from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Plus } from "lucide-react";
import React, { useMemo } from "react";

export function TopicDetails({ topic }: { topic?: Topic | null }) {
  const { locale, lang } = useI18n();
  const { mainTopics, subTopics, addNewSubTopic, noSections } =
    locale.user.topics;
  const { data, isPending, isRefetching } = useGetTopicSections({
    topicId: topic?.id || "",
  });
  const { push } = useCustomRouter();
  const createSectionDisclosure = useDisclosure();

  const { topicName, topicDescription, LucideIcon } = useMemo(() => {
    return {
      topicName: localize({ key: "name", lang, object: topic }) || "",
      topicDescription:
        localize({ key: "description", lang, object: topic }) || "",
      LucideIcon:
        getLucideIconComponent(topic?.topic_metadata?.icon || "") || null,
    };
  }, [topic, lang]);

  const crumbs = [
    { route: UserRoutes.TOPICS_PAGE, title: mainTopics },
    {
      route: UserRoutes.TOPIC_DETAILS_PAGE?.replace(
        "TOPIC_ID",
        topic?.id as string,
      ),
      title: topicName,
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
            onPress={createSectionDisclosure?.onOpen}
          >
            {addNewSubTopic}
          </Button>
        }
      >
        <div className="flex items-center gap-2">
          {LucideIcon && <LucideIcon className="size-5" />}
          <h1 className="text-start font-bold text-lg">{topicName}</h1>
          <TopicChip type="topic" />
        </div>

        <p className="text-start opacity-60">{topicDescription}</p>
      </HeroCard>

      <h2 className="text-lg font-bold mt-5">{subTopics}</h2>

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
          <p className="text-center text-gray-500 col-span-full">
            {noSections}
          </p>
        )}

        {data?.data?.map((section) => (
          <ContentCard
            key={section?.id}
            resource={section}
            resourceType="section"
            actions={
              <TopicCardActions resource={section} resourceType="section" />
            }
            isPressable
            className="min-h-32"
            onPress={() =>
              push({
                href: UserRoutes.SECTION_DETAILS_PAGE.replace(
                  "TOPIC_ID",
                  topic?.id || "",
                ).replace("SECTION_ID", section?.id || ""),
              })
            }
          />
        ))}
      </menu>

      <TopicModal
        isOpen={createSectionDisclosure?.isOpen}
        onOpenChange={createSectionDisclosure?.onOpenChange}
        onClose={createSectionDisclosure?.onClose}
        resourceType="section"
      />
    </div>
  );
}
