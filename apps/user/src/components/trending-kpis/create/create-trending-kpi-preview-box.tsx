"use client";

import { useTrendingKPIsStore } from "@/stores";
import { Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { PreviewBox } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

export function CreateTrendingKpiPreviewBox() {
  const { locale } = useI18n();
  const { trendingKpiDraft } = useTrendingKPIsStore();
  const { addNewKPI } = locale.user.kpis;
  const addNewKPITexts = addNewKPI;
  const LucideIcon = getLucideIconComponent(trendingKpiDraft?.icon || "");

  const previewBoxes = useMemo(
    () => [
      {
        title: addNewKPI.selectedBigNumber,
        content:
          trendingKpiDraft?.superset_chart_id &&
          trendingKpiDraft?.superset_chart_name
            ? `${trendingKpiDraft?.superset_chart_name} (${trendingKpiDraft?.superset_chart_id})`
            : null,
      },
      {
        title: addNewKPI.selectedName,
        content:
          trendingKpiDraft?.name_en && trendingKpiDraft?.name_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{trendingKpiDraft?.name_en}</p>
              <span>{"-"}</span>
              <p>{trendingKpiDraft?.name_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPITexts?.selectedSource || addNewKPI.selectedName,
        content:
          trendingKpiDraft?.source_en && trendingKpiDraft?.source_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{trendingKpiDraft?.source_en}</p>
              <span>{"-"}</span>
              <p>{trendingKpiDraft?.source_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedUnit,
        content:
          trendingKpiDraft?.unit_en && trendingKpiDraft?.unit_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{trendingKpiDraft?.unit_en}</p>
              <span>{"-"}</span>
              <p>{trendingKpiDraft?.unit_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedIcon,
        content:
          trendingKpiDraft?.icon && LucideIcon ? (
            <LucideIcon className="size-4" />
          ) : null,
      },
      {
        title: addNewKPI.selectedXAxisLabel,
        content:
          trendingKpiDraft?.x_axis_label_en &&
          trendingKpiDraft?.x_axis_label_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{trendingKpiDraft?.x_axis_label_en}</p>
              <span>{"-"}</span>
              <p>{trendingKpiDraft?.x_axis_label_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedYAxisLabel,
        content:
          trendingKpiDraft?.y_axis_label_en &&
          trendingKpiDraft?.y_axis_label_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{trendingKpiDraft?.y_axis_label_en}</p>
              <span>{"-"}</span>
              <p>{trendingKpiDraft?.y_axis_label_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedPositiveChangeColor,
        content: trendingKpiDraft?.positive_change_color ? (
          <div
            className="size-4 rounded-full"
            style={{
              backgroundColor: trendingKpiDraft?.positive_change_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedNegativeChangeColor,
        content: trendingKpiDraft?.negative_change_color ? (
          <div
            className="size-4 rounded-full"
            style={{
              backgroundColor: trendingKpiDraft?.negative_change_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedCachedTrendColor,
        content: trendingKpiDraft?.cached_trend_color ? (
          <div
            className="size-4 rounded-full"
            style={{
              backgroundColor: trendingKpiDraft?.cached_trend_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedCacheRefreshInterval,
        content: trendingKpiDraft?.cache_refresh_interval_hours ? (
          <div className="flex flex-wrap gap-1">
            <p>{trendingKpiDraft?.cache_refresh_interval_hours}</p>
          </div>
        ) : null,
      },
      {
        title: addNewKPI.selectedMaxCachedTrendPoints,
        content: trendingKpiDraft?.max_cached_trend_points ? (
          <div className="flex flex-wrap gap-1">
            <p>{trendingKpiDraft?.max_cached_trend_points}</p>
          </div>
        ) : null,
      },
      {
        title: addNewKPI.description,
        content:
          trendingKpiDraft?.description_en &&
          trendingKpiDraft?.description_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{trendingKpiDraft?.description_en}</p>
              <span>{"-"}</span>
              <p>{trendingKpiDraft?.description_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedSectionPlacements,
        content:
          trendingKpiDraft?.section_placements &&
          trendingKpiDraft?.section_placements?.length > 0 ? (
            <menu className="flex gap-1 flex-wrap col-span-full">
              {trendingKpiDraft?.section_placements?.map((placement) => (
                <Chip
                  key={placement.id}
                  color="primary"
                  variant="bordered"
                  size="sm"
                >
                  {placement.name}
                </Chip>
              ))}
            </menu>
          ) : null,
      },
      {
        title: addNewKPI.selectedPlacements,
        content:
          trendingKpiDraft?.placements?.length &&
          trendingKpiDraft?.placements?.length > 0 ? (
            <menu className="flex gap-1 flex-wrap col-span-full">
              {trendingKpiDraft?.placements?.map((placement) => (
                <Chip
                  key={placement.id}
                  color="primary"
                  variant="bordered"
                  size="sm"
                >
                  {placement.name}
                </Chip>
              ))}
            </menu>
          ) : null,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trendingKpiDraft],
  );

  return (
    <menu className="w-full grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 p-5">
      {previewBoxes.map((box, index) => (
        <PreviewBox
          key={box.title || `${index}`}
          title={box.title}
          content={box?.content}
        />
      ))}
    </menu>
  );
}
