"use client";

import { DetailsCard } from "@/components";
import { Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { ContentDetail, ReviewPoolItem } from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import { FileText, Info } from "lucide-react";
import React from "react";

export function Section({ details }: { details: ReviewPoolItem }) {
  const { locale } = useI18n();

  const { sectionDetails } = locale.user.applications;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  const LucideIcon = getLucideIconComponent(
    content?.metadata?.icon ?? undefined,
  );
  const sectionRole = content?.metadata?.section_role;
  const ministryPlanningBadgeLabel =
    locale.user.topics.addNewTopicForm?.ministryPlanningIndicatorBadge;

  const sectionDetailsCard = [
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.name_ar,
      content: content?.name_ar,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.name_en,
      content: content?.name_en,
    },

    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.icon,
      content: LucideIcon ? (
        <LucideIcon
          className="size-8 shrink-0"
          style={{ color: content?.icon_color ?? undefined }}
        />
      ) : (
        <span className="text-default-500">—</span>
      ),
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.ministryPlanningIndicator,
      content:
        sectionRole === "ministry_planning_indicators" &&
        ministryPlanningBadgeLabel ? (
          <Chip size="sm" variant="flat" color="primary" className="w-fit">
            {ministryPlanningBadgeLabel}
          </Chip>
        ) : sectionRole ? (
          <span className="text-xl font-medium">{String(sectionRole)}</span>
        ) : (
          <span className="text-default-500">—</span>
        ),
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.mainTopic,
      content: (
        <div>
          <div>{content?.parent?.name_ar}</div>
          <div>{content?.parent?.name_en}</div>
        </div>
      ),
    },

    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.description_ar,
      content: content?.description_ar,
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: sectionDetails.description_en,
      content: content?.description_en,
      isSpanned: true,
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {sectionDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sectionDetailsCard?.map((card) => {
          const { isSpanned, ...cardProps } = card;
          return isSpanned ? (
            <div key={cardProps.title} className="sm:col-span-2">
              <DetailsCard {...cardProps} />
            </div>
          ) : (
            <DetailsCard key={cardProps.title} {...cardProps} />
          );
        })}
      </div>
    </div>
  );
}
