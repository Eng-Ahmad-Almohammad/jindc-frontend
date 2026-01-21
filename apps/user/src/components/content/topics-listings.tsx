"use client";

import { TopicCardActions, TopicModal } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Button, Skeleton, useDisclosure } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useGetTopics } from "@workspace/hooks";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, ContentCard, HeroCard } from "@workspace/ui";
import { Plus } from "lucide-react";
import React from "react";

export function TopicsListings() {
  const { locale } = useI18n();
  const { data, isPending, isRefetching } = useGetTopics({
    BASE_BACKEND_API,
  });
  const createTopicDisclosure = useDisclosure();
  const { push } = useCustomRouter();

  const { mainTopics, addNewTopic } = locale.user.topics;
  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: home,
    },
    {
      route: UserRoutes.TOPICS_PAGE,
      title: mainTopics,
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-10">
      <HeroCard
        endContent={
          <Button
            size="sm"
            startContent={<Plus />}
            color="primary"
            className="ms-auto"
            onPress={createTopicDisclosure?.onOpen}
          >
            <p>{addNewTopic}</p>
          </Button>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">{mainTopics}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />

      <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.topics }).map((_, index) => (
              <Skeleton key={index} className="min-h-32 rounded-lg" />
            ))}
          </>
        )}

        {data?.data?.map((topic) => (
          <ContentCard
            key={topic?.id}
            resource={topic}
            resourceType="topic"
            actions={<TopicCardActions resource={topic} resourceType="topic" />}
            isPressable
            className="min-h-32"
            onPress={() =>
              push({
                href: UserRoutes.TOPIC_DETAILS_PAGE.replace(
                  "TOPIC_ID",
                  topic?.id || "",
                ),
              })
            }
          />
        ))}
      </menu>

      <TopicModal
        isOpen={createTopicDisclosure?.isOpen}
        onOpenChange={createTopicDisclosure?.onOpenChange}
        onClose={createTopicDisclosure?.onClose}
        resourceType="topic"
      />
    </div>
  );
}
