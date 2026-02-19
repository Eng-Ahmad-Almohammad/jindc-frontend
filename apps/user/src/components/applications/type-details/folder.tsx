import { DetailsCard } from "@/components";
import { useI18n } from "@workspace/i18n";
import { ContentDetail, ReviewPoolItem } from "@workspace/types";
import {  Info } from "lucide-react";
import { Languages, Link } from "lucide-react";
import React from "react";

export function Folder({ details }: { details: ReviewPoolItem }) {
  const { locale } = useI18n();
  const { folderDetails } = locale.user.applications;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  console.log("content", content);
  const folderDetailsCard = [
    {
      icon: <Languages className="size-4 shrink-0" />,
      title: folderDetails.name_ar,
      content: content?.name_ar,
    },
    {
      icon: <Languages className="size-4 shrink-0" />,
      title: folderDetails.name_en,
      content: content?.name_en,
    },

    {
      icon: <Link className="size-4 shrink-0" />,
      title: folderDetails.sections,
      content: (
        <div>
          <div>{content?.parent?.name_ar}</div>
          <div>{content?.parent?.name_en}</div>
        </div>
      ),
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {folderDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {folderDetailsCard.map((card) => {
          return <DetailsCard key={card.title} {...card} />;
        })}
      </div>
    </div>
  );
}
