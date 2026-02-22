"use client";
import { DetailsCard } from "@/components";
import { useI18n } from "@workspace/i18n";
import { ContentDetail, DetailsWithContent } from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import { FileText, Info, Tag } from "lucide-react";
import React from "react";

export function MainTopic({ topic }: { topic: DetailsWithContent }) {
  const { locale } = useI18n();
  const { topicDetails } = locale.user.applications;
  const content = (topic?.content_object_detail ??
    null) as ContentDetail | null;
  const LucideIcon = getLucideIconComponent(
    content?.topic_metadata?.icon ?? undefined,
  );

  const detailsContent = [
    {
      icon: <Info className="size-4 shrink-0" />,
      title: topicDetails.name_en,
      content: content?.name_en ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: topicDetails.name_ar,
      content: content?.name_ar ?? "—",
    },
    {
      icon: <Tag className="size-4 shrink-0" />,
      title: content?.topic_metadata?.icon ?? "—",
      content: LucideIcon ? (
        <LucideIcon className="size-8" />
      ) : (
        <span className="text-default-500">—</span>
      ),
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: topicDetails.description_ar,
      content: content?.description_ar,
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: topicDetails.description_en,
      content: content?.description_en,
      isSpanned: true,
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {topicDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {detailsContent?.map((content) => {
          const { isSpanned, ...cardProps } = content;
          return isSpanned ? (
            <div key={cardProps.title ?? ""} className="sm:col-span-2">
              <DetailsCard {...cardProps} />
            </div>
          ) : (
            <DetailsCard key={cardProps.title ?? ""} {...cardProps} />
          );
        })}
      </div>
    </div>
  );
}
