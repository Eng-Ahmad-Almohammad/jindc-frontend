"use client";

import { useKPIsStore } from "@/stores";
import { Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { PreviewBox } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

export function CreateKPIPreviewBox() {
  const { locale } = useI18n();
  const { kpiDraft } = useKPIsStore();

  const { addNewKPI } = locale.user.kpis;

  const LucideIcon = getLucideIconComponent(kpiDraft?.icon || "");

  const previewBoxes = useMemo(
    () => [
      {
        title: addNewKPI.selectedBigNumber,
        content: kpiDraft?.superset_chart_id,
      },
      {
        title: addNewKPI.selectedName,
        content:
          kpiDraft?.name_en && kpiDraft?.name_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{kpiDraft?.name_en}</p>
              <span>{"-"}</span>
              <p>{kpiDraft?.name_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedUnit,
        content:
          kpiDraft?.unit_en && kpiDraft?.unit_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{kpiDraft?.unit_en}</p>
              <span>{"-"}</span>
              <p>{kpiDraft?.unit_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedPeriod,
        content: kpiDraft?.refresh_period ? (
          <p>{kpiDraft?.refresh_period}</p>
        ) : null,
      },
      {
        title: addNewKPI.selectedIcon,
        content:
          kpiDraft?.icon && LucideIcon ? (
            <LucideIcon className="size-4" />
          ) : null,
      },
      {
        title: addNewKPI.selectedPositiveChangeColor,
        content: kpiDraft?.positive_change_color ? (
          <div
            className="size-3 rounded-sm"
            style={{
              backgroundColor: kpiDraft?.positive_change_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedNegativeChangeColor,
        content: kpiDraft?.negative_change_color ? (
          <div
            className="size-3 rounded-sm"
            style={{
              backgroundColor: kpiDraft?.negative_change_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedPlacements,
        content:
          kpiDraft?.placements?.length && kpiDraft?.placements?.length > 0 ? (
            <menu className="flex gap-1 flex-wrap">
              {kpiDraft?.placements?.map((placement) => (
                <Chip
                  key={placement.id}
                  color="primary"
                  variant="bordered"
                  size="sm"
                >
                  {`${placement.place}: ${placement.id}`}
                </Chip>
              ))}
            </menu>
          ) : null,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kpiDraft],
  );

  return (
    <menu className="flex gap-x-6 gap-y-2 p-5 flex-wrap">
      {previewBoxes.map((box) => (
        <PreviewBox key={box.title} title={box.title} content={box?.content} />
      ))}
    </menu>
  );
}
