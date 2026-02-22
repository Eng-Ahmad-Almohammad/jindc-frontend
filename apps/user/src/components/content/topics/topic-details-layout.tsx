"use client";

import {
  ContentModal,
  TopicDetailsTabsNavigator,
  TopicProvider,
} from "@/components";
import { useDisclosure } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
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
  const { lang } = useI18n();
  const { sectionId } = useParams();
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
