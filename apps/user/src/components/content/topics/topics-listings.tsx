"use client";

import { ContentCardActions, ContentModal } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import {
  Button,
  Select,
  SelectItem,
  Skeleton,
  useDisclosure,
} from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import {
  useCustomRouter,
  useGetTopics,
  useSearchParamsHandler,
} from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { ContentCard, HeroCard } from "@workspace/ui";
import { Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React from "react";

const PUBLISH_STATUS_ALL = "all";
const PUBLISH_STATUS_PUBLISHED = "published";
const PUBLISH_STATUS_UNPUBLISHED = "unpublished";

export function TopicsListings() {
  const { locale } = useI18n();
  const searchParams = useSearchParams();
  const { appendQueryString } = useSearchParamsHandler();

  const publishStatus =
    searchParams.get("publish_status") ?? PUBLISH_STATUS_ALL;

  const { data, isPending, isRefetching } = useGetTopics({
    BASE_BACKEND_API,
    publishStatus,
  });
  const createTopicDisclosure = useDisclosure();
  const { push } = useCustomRouter();

  const { mainTopics, addNewTopic, publishStatusFilter } = locale.user.topics;
  const { empty } = locale.common.global;
  const isEmpty =
    !isPending && !isRefetching && (data?.data?.length ?? 0) === 0;

  const publishStatusOptions = [
    { key: PUBLISH_STATUS_ALL, label: publishStatusFilter?.all },
    { key: PUBLISH_STATUS_PUBLISHED, label: publishStatusFilter?.published },
    {
      key: PUBLISH_STATUS_UNPUBLISHED,
      label: publishStatusFilter?.unpublished,
    },
  ];

  const handlePublishStatusChange = (keys: "all" | Set<string | number>) => {
    const value = (
      typeof keys === "string"
        ? PUBLISH_STATUS_ALL
        : (Array.from(keys)[0] ?? PUBLISH_STATUS_ALL)
    ) as string;

    appendQueryString({ publish_status: value });
  };

  return (
    <div className="flex flex-col gap-4">
      <HeroCard
        endContent={
          <section className="flex w-full gap-5 items-end">
            <Select
              size="sm"
              label={publishStatusFilter?.label}
              labelPlacement="outside"
              className="max-w-[180px] ms-auto"
              selectedKeys={[publishStatus]}
              onSelectionChange={handlePublishStatusChange}
            >
              {publishStatusOptions.map(({ key, label }) => (
                <SelectItem key={key} textValue={label}>
                  {label}
                </SelectItem>
              ))}
            </Select>

            <Button
              size="sm"
              startContent={<Plus />}
              color="primary"
              onPress={createTopicDisclosure?.onOpen}
            >
              <p>{addNewTopic}</p>
            </Button>
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">{mainTopics}</h1>
      </HeroCard>

      <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.topics }).map((_, index) => (
              <Skeleton key={index} className="min-h-32 rounded-lg" />
            ))}
          </>
        )}

        {isEmpty && (
          <p className="col-span-full mx-auto my-10 text-center text-default-500">
            {empty?.topics}
          </p>
        )}

        {!isEmpty &&
          data?.data?.map((topic) => (
            <ContentCard
              key={topic?.id}
              resource={topic}
              resourceType="topic"
              actions={
                <ContentCardActions resource={topic} resourceType="topic" />
              }
              isPressable
              className="min-h-32"
              onPress={() =>
                push({
                  href: UserRoutes.TOPIC_KPIS_PAGE.replace(
                    "TOPIC_ID",
                    topic?.id || "",
                  ),
                })
              }
            />
          ))}
      </menu>

      <ContentModal
        isOpen={createTopicDisclosure?.isOpen}
        onOpenChange={createTopicDisclosure?.onOpenChange}
        onClose={createTopicDisclosure?.onClose}
        resourceType="topic"
      />
    </div>
  );
}
