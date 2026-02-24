"use client";

import {
  ContentModal,
  TopicDetailsTabsNavigator,
  TopicProvider,
} from "@/components";
import { useDisclosure } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { localize, useI18n } from "@workspace/i18n";
import { Topic, WorkflowFilterStatus } from "@workspace/types";
import { ContentNodeChip, HeroCard, WorkflowStatusChip } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function TopicDetailsLayout({
  topic,
  children,
}: {
  topic?: Topic | null;
  children: React.ReactNode;
}) {
  const { locale, lang } = useI18n();
  const { sectionId } = useParams();
  const createSectionDisclosure = useDisclosure();
  const { filters } = useFilters<{ workflow_status?: WorkflowFilterStatus }>();

  const { workflowStatus } = locale.common.global;

  const { topicName, topicDescription, LucideIcon } = useMemo(() => {
    return {
      topicName: localize({ key: "name", lang, object: topic }) || "",
      topicDescription:
        localize({ key: "description", lang, object: topic }) || "",
      LucideIcon:
        getLucideIconComponent(topic?.topic_metadata?.icon || "") || null,
    };
  }, [topic, lang]);

  const workflowStatusOptions = [
    { key: "published", label: workflowStatus.published },
    { key: "draft", label: workflowStatus.draft },
    { key: "submitted", label: workflowStatus.submitted },
    { key: "under_review", label: workflowStatus.underReview },
    { key: "rejected", label: workflowStatus.rejected },
  ];

  if (sectionId) {
    return <TopicProvider topic={topic}>{children}</TopicProvider>;
  }

  return (
    <TopicProvider topic={topic}>
      <div className="flex flex-col gap-4 p-5">
        <HeroCard>
          <div className="flex items-center gap-2">
            {LucideIcon && <LucideIcon className="size-5" />}
            <h1 className="text-start font-bold text-lg">{topicName}</h1>

            <ContentNodeChip type="topic" />
            <WorkflowStatusChip status={topic?.status} />
          </div>

          <p className="text-start opacity-60">{topicDescription}</p>

          <Filter
            paramKey="workflow_status"
            type="select"
            options={workflowStatusOptions}
            className="w-fit ms-auto"
            selectProps={{
              size: "sm",
              label: workflowStatus.label,
              placeholder: workflowStatus.label,
              defaultSelectedKeys: filters?.workflow_status
                ? [filters?.workflow_status]
                : undefined,
            }}
          />
        </HeroCard>

        <TopicDetailsTabsNavigator />

        {children}

        <ContentModal
          isOpen={createSectionDisclosure?.isOpen}
          onOpenChange={createSectionDisclosure?.onOpenChange}
          onClose={createSectionDisclosure?.onClose}
          resourceType="section"
          parent={topic?.id as string}
        />
      </div>
    </TopicProvider>
  );
}
