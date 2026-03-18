"use client";

import {
  DetailsCard,
  TrendingKpiDetailedViewer,
  ViewerModal,
} from "@/components";
import { getPlacementDisplayLabel } from "@/utils";
import { Button, useDisclosure } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import {
  ContentDetail,
  DetailsWithContent,
  TrendingKpi,
} from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import {
  FileText,
  Info,
  Languages,
  Link,
  MoveHorizontal,
  MoveVertical,
  PaintbrushVertical,
  Pin,
  Target,
} from "lucide-react";
import React from "react";

export function KPIsTrends({ details }: { details: DetailsWithContent }) {
  const { locale, lang } = useI18n();
  const { kpisTrendsDetails, kpisTrendsPlacementTypes } =
    locale.user.applications;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  const trendingKpiContent = content as TrendingKpi | null;
  const LucideIcon = getLucideIconComponent(content?.icon ?? undefined);
  const { isOpen, onOpen, onClose } = useDisclosure({ defaultOpen: false });
  const handleViewTrendingKpi = () => onOpen();
  const detailsCardValue = [
    {
      icon: <Info className="size-4 shrink-0" />,
      title: kpisTrendsDetails.arabicName,
      content: content?.name_ar ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: kpisTrendsDetails.englishName,
      content: content?.name_en ?? "—",
    },
    {
      icon: <Languages className="size-4 shrink-0" />,
      title: kpisTrendsDetails.SourceOfTrends,
      content: localize({ object: content, key: "source", lang }) ?? "—",
    },

    {
      icon: <Languages className="size-4 shrink-0" />,
      title: kpisTrendsDetails.trendsUnit,
      content: localize({ object: content, key: "unit", lang }) ?? "—",
    },
    {
      icon: <MoveHorizontal className="size-4 shrink-0" />,
      title: kpisTrendsDetails.TitleOfX,
      content: localize({ object: content, key: "x_axis_label", lang }) ?? "—",
    },
    {
      icon: <MoveVertical className="size-4 shrink-0" />,
      title: kpisTrendsDetails.TitleOfY,
      content: localize({ object: content, key: "y_axis_label", lang }) ?? "—",
    },
    {
      icon: <PaintbrushVertical className="size-4 shrink-0" />,
      title: kpisTrendsDetails.positiveChangeColor,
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
      title: kpisTrendsDetails.negativeChangeColor,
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
      icon: <Target className="size-4 shrink-0" />,
      title: kpisTrendsDetails.trendsIcon,
      content: LucideIcon ? (
        <LucideIcon className="size-8" />
      ) : (
        <span className="text-default-500">—</span>
      ),
    },
    {
      icon: <Pin className="size-4 shrink-0" />,
      title: kpisTrendsDetails.placement,
      content: (
        <div>
          <div>
            {localize({
              object: content?.placements?.[0]?.topic_info,
              key: "name",
              lang,
            }) ?? "—"}
          </div>
          <div>
            {getPlacementDisplayLabel({
              placement: content?.placements?.[0],
              labels: kpisTrendsPlacementTypes,
              lang,
              contentTypeDisplay: details?.content_type_display,
            })}
          </div>
        </div>
      ),
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: kpisTrendsDetails.description_en,
      content: content?.description_en,
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: kpisTrendsDetails.description_ar,
      content: content?.description_ar,
      isSpanned: true,
    },
    {
      icon: <Link className="size-4 shrink-0" />,
      title:
        (kpisTrendsDetails as { viewTrendingKpi?: string }).viewTrendingKpi ??
        "View Trending KPI",
      content: (
        <Button
          size="sm"
          color="primary"
          variant="solid"
          startContent={<Link className="size-4" />}
          onPress={handleViewTrendingKpi}
        >
          {(kpisTrendsDetails as { viewTrendingKpi?: string })
            .viewTrendingKpi ?? "View Trending KPI"}
        </Button>
      ),
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {kpisTrendsDetails.title}
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {detailsCardValue?.map((card) => {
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

      <ViewerModal
        isOpen={isOpen}
        onClose={onClose}
        title={kpisTrendsDetails.title}
        size="5xl"
      >
        {trendingKpiContent && (
          <TrendingKpiDetailedViewer trendingKpi={trendingKpiContent} />
        )}
      </ViewerModal>
    </div>
  );
}
