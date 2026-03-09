"use client";

import { useKPIsStore } from "@/stores";
import { Chip } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { PreviewBox } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

export function CreateKPIPreviewBox() {
  const { locale, lang } = useI18n();
  const { kpiDraft } = useKPIsStore();

  const { addNewKPI } = locale.user.kpis;

  const LucideIcon = getLucideIconComponent(kpiDraft?.icon || "");

  const previewBoxes = useMemo(
    () => [
      {
        title: addNewKPI.selectedBigNumber,
        content:
          kpiDraft?.superset_chart_id && kpiDraft?.superset_chart_name
            ? `${kpiDraft?.superset_chart_name} (${kpiDraft?.superset_chart_id})`
            : null,
      },
      {
        title: addNewKPI.selectedName,
        content:
          kpiDraft?.name_en || kpiDraft?.name_ar ? (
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
          kpiDraft?.unit_en || kpiDraft?.unit_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{kpiDraft?.unit_en}</p>
              <span>{"-"}</span>
              <p>{kpiDraft?.unit_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedPreviousValue,
        content: kpiDraft?.previous_value ? (
          <p>{kpiDraft?.previous_value}</p>
        ) : null,
      },
      {
        title: addNewKPI.selectedPeriod,
        content: (() => {
          const period = kpiDraft?.refresh_period;
          if (!period) return null;

          const periodLabel =
            locale.common.forms.select.refreshPeriod[
              period as keyof typeof locale.common.forms.select.refreshPeriod
            ] || period;

          return <p>{periodLabel}</p>;
        })(),
      },
      {
        title: addNewKPI.selectedPeriodicDuration,
        content: (() => {
          const duration = kpiDraft?.periodic_duration;
          if (!duration || !kpiDraft?.refresh_period) return null;
          if (kpiDraft.refresh_period === "quarter") {
            const quarterKey =
              `quarter${duration}` as keyof typeof locale.common.forms.select.quarter;
            const label = locale.common.forms.select.quarter[quarterKey];
            return label ? <p>{label}</p> : <p>{duration}</p>;
          }
          return <p>{duration}</p>;
        })(),
      },
      {
        title: addNewKPI.selectedIcon,
        content:
          kpiDraft?.icon && LucideIcon ? (
            <LucideIcon
              className="size-4"
              style={{ color: kpiDraft?.icon_color }}
            />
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
              {kpiDraft?.placements?.map((placement) => {
                const placementKey =
                  placement.place === "gov"
                    ? "governorates"
                    : placement.place === "topic"
                      ? "topics"
                      : placement.place === "section"
                        ? "sections"
                        : placement.place;

                const placementLabel =
                  addNewKPI.placements[
                    placementKey as keyof typeof addNewKPI.placements
                  ] || placement.place;

                return (
                  <Chip
                    key={placement.id}
                    color="primary"
                    variant="bordered"
                    size="sm"
                  >
                    {`${localize({ key: "name", lang, object: placement })} (${placementLabel})`}
                  </Chip>
                );
              })}
            </menu>
          ) : null,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kpiDraft],
  );

  return (
    <menu className="w-full grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 p-5">
      {previewBoxes?.map((box, index) => (
        <PreviewBox
          key={box.title + index}
          title={box.title}
          content={box?.content}
        />
      ))}
    </menu>
  );
}
