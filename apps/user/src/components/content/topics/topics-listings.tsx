"use client";

import { isAuthorized } from "@/auth";
import { ContentCardActions, ContentModal } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetTopics } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Skeleton, useDisclosure } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { WorkflowFilterStatus } from "@workspace/types";
import { ContentCard, HeroCard, UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo } from "react";

export function TopicsListings() {
  const { locale } = useI18n();

  const { filters } = useFilters<{
    workflow_status?: WorkflowFilterStatus;
  }>();

  const { data, isPending, isRefetching } = useGetTopics({
    BASE_BACKEND_API,
    ...filters,
  });
  const createTopicDisclosure = useDisclosure();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();

  const { mainTopics, addNewTopic } = locale.user.topics;
  const { workflowStatus, empty } = locale.common.global;

  const isEmpty =
    !isPending && !isRefetching && (data?.data?.results?.length ?? 0) === 0;

  const workflowStatusOptions = [
    { key: "published", label: workflowStatus.published },
    { key: "draft", label: workflowStatus.draft },
    { key: "submitted", label: workflowStatus.submitted },
    { key: "under_review", label: workflowStatus.underReview },
    { key: "rejected", label: workflowStatus.rejected },
  ];

  const { canWriteTopic, canReadTopic } = useMemo(
    () => ({
      canWriteTopic: isAuthorized({
        permissions: ["content.contentnode.write_contentnode"],
        permissionsMatrix,
      }),
      canReadTopic: isAuthorized({
        permissions: ["content.contentnode.read_contentnode"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadTopic && !canWriteTopic) return <UnauthorizedAlert />;

  return (
    <div className="flex flex-col gap-4">
      <HeroCard
        endContent={
          <section className="flex w-full gap-5 items-end justify-end">
            <Filter
              paramKey="workflow_status"
              type="select"
              options={workflowStatusOptions}
              className="w-fit"
              selectProps={{
                size: "sm",
                className: "max-w-[180px] ms-auto",
                label: workflowStatus.label,
                placeholder: workflowStatus.label,
              }}
            />

            {canWriteTopic && (
              <Button
                size="sm"
                startContent={<Plus />}
                color="primary"
                onPress={createTopicDisclosure?.onOpen}
              >
                <p>{addNewTopic}</p>
              </Button>
            )}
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
          data?.data?.results?.map((topic) => (
            <ContentCard
              key={topic?.id}
              resource={topic}
              resourceType="topic"
              actions={
                canWriteTopic && (
                  <ContentCardActions resource={topic} resourceType="topic" />
                )
              }
              isPressable
              className="min-h-32"
              onPress={() =>
                push({
                  href: UserRoutes.TOPIC_SECTIONS_PAGE.replace(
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
