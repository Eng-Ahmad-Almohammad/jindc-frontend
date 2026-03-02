"use client";
import { DetailsCard } from "@/components";
import { getPlacementDisplayLabel } from "@/utils";
import { localize, useI18n } from "@workspace/i18n";
import type { ContentDetail, DetailsWithContent } from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import {
  Calendar,
  FileText,
  Info,
  PaintbrushVertical,
  Percent,
  Pin,
  Tag,
  Target,
} from "lucide-react";
import React from "react";

/** KPI content from pool details API (content_object_detail when content_type is kpi). */

function formatPercent(value: number | string | null | undefined): string {
  if (value == null) return "—";
  const n = typeof value === "string" ? parseFloat(value) : value;
  if (Number.isNaN(n)) return "—";
  return `${n}%`;
}

export function KPIs({ details }: { details: DetailsWithContent }) {
  const { locale, lang } = useI18n();
  const { indicatorDetails, kpisTrendsPlacementTypes } =
    locale.user.applications;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  const currentValue = content?.current_value;
  const previousValue = content?.previous_value;
  const LucideIcon = getLucideIconComponent(content?.icon ?? undefined);
  const currentValueCard = [
    {
      icon: <Percent className="size-4 shrink-0" />,
      title: indicatorDetails.arabicName,
      content: content?.name_ar ?? "—",
    },
    {
      icon: <Percent className="size-4 shrink-0" />,
      title: indicatorDetails.englishName,
      content: content?.name_en ?? "—",
    },

    {
      icon: <Percent className="size-4 shrink-0" />,
      title: indicatorDetails.currentValue,
      content: formatPercent(currentValue),
    },
    {
      icon: <Calendar className="size-4 shrink-0" />,
      title: indicatorDetails.previousValue,
      content: formatPercent(previousValue),
    },
    {
      icon: <Target className="size-4 shrink-0" />,
      title: indicatorDetails.icon,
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
      icon: <Tag className="size-4 shrink-0" />,
      title: indicatorDetails.deuration,
      content: content?.refresh_period ?? "—",
    },
    {
      icon: <PaintbrushVertical className="size-4 shrink-0" />,
      title: indicatorDetails.positiveColor,
      content: (
        <div
          className=" h-10 w-10  rounded-md "
          style={{
            backgroundColor: content?.positive_change_color ?? undefined,
          }}
        />
      ),
    },

    {
      icon: <PaintbrushVertical className="size-4 shrink-0" />,
      title: indicatorDetails.negativeColor,
      content: (
        <div
          className=" h-10 w-10  rounded-md "
          style={{
            backgroundColor: content?.negative_change_color ?? undefined,
          }}
        />
      ),
    },
    {
      icon: <Tag className="size-4 shrink-0" />,
      title: indicatorDetails.unit,
      content: localize({ object: content, key: "unit", lang: lang }) ?? "—",
    },
    {
      icon: <Pin className="size-4 shrink-0" />,
      title: indicatorDetails.placements,
      content: (
        <div>
          <div className="text-xl ">
            {getPlacementDisplayLabel({
              placement: content?.placements?.[0],
              labels: kpisTrendsPlacementTypes,
              lang,
              contentTypeDisplay: details?.content_type_display,
            })}
          </div>
          <div>
            {localize({
              object: content?.placements?.[0]?.entity_info,
              key: "name",
              lang,
            }) ?? "—"}
          </div>
        </div>
      ),
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: indicatorDetails.description_en,
      content: content?.description_en,
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: indicatorDetails.description_ar,
      content: content?.description_ar,
      isSpanned: true,
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {indicatorDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {currentValueCard?.map((card) => {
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
