"use client";
import { DetailsCard } from "@/components";
import { getPlacementDisplayLabel } from "@/utils";
import { localize, useI18n } from "@workspace/i18n";
import type {
  Dashboard as DashboardType,
  ReviewPoolItem,
} from "@workspace/types";
import { FileText, Info, Pin } from "lucide-react";
import React from "react";

export function Dashboard({ details }: { details: ReviewPoolItem }) {
  const { locale, lang } = useI18n();
  const { dashboardDetails, kpisTrendsPlacementTypes } =
    locale.user.applications;

  const content = (details?.content_object_detail ??
    null) as DashboardType | null;

  const dashboardCards = [
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.name_en,
      content: content?.name_en ?? "—",
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.name_ar,
      content: content?.name_ar ?? "—",
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.description_en,
      content: content?.description_en ?? "—",
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.description_ar,
      content: content?.description_ar ?? "—",
      isSpanned: true,
    },
    {
      icon: <Pin className="size-4 shrink-0" />,
      title: dashboardDetails.placement,
      content: (
        <div>
          <div>
            {getPlacementDisplayLabel({
              placement: {
                entity_type: content?.entity_info?.type,
              },
              labels: kpisTrendsPlacementTypes,
              lang,
            })}
          </div>
          <div>
            {localize({ object: content?.entity_info, key: "name", lang }) ??
              ""}
          </div>
        </div>
      ),
      isSpanned: true,
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {dashboardDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {dashboardCards?.map((card) => {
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
