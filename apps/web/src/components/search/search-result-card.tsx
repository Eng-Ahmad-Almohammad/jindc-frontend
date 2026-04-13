"use client";

import { CardGovernorates, ContentChainLinks, TrendChart } from "@/components";
import { SearchObject, SearchObjectType } from "@/types";
import { Card, CardBody, CardHeader, Chip, Divider } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { ContentResource } from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

export function SearchResultCard({
  searchObject,
}: {
  searchObject: SearchObject;
}) {
  const { lang, locale } = useI18n();

  const { sourceLabels } = locale.common.global.search.searchPage;

  const { title, name, description, LucideIcon, kpiValueDisplay, unit, chipText } =
    useMemo(() => {
      const raw = searchObject?.current_value;
      const hasValue =
        raw != null && String(raw).trim() !== "" && !Number.isNaN(parseFloat(String(raw)));
      const kpiValueDisplay = !hasValue
        ? "-"
        : (() => {
            const value = parseFloat(String(raw));
            const rounded = Math.round(value * 100) / 100;
            return rounded % 1 === 0
              ? rounded.toLocaleString(undefined, {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })
              : rounded.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                });
          })();

      return {
        title: localize({ key: "title", lang, object: searchObject }),
        name: localize({ key: "name", lang, object: searchObject }),
        description: localize({
          key: "description",
          lang,
          object: searchObject,
        }),
        unit: localize({ key: "unit", lang, object: searchObject }),
        LucideIcon: getLucideIconComponent(searchObject?.icon || "") || null,
        kpiValueDisplay,
        chipText:
          searchObject?.source === "content_nodes"
            ? sourceLabels[searchObject?.type as keyof typeof sourceLabels]
            : sourceLabels[searchObject?.source as keyof typeof sourceLabels],
      };
    }, [searchObject, lang, sourceLabels]);

  return (
    <Card shadow="none" className="px-2 flex flex-col">
      <CardHeader className="w-full flex flex-wrap gap-2 items-start justify-start">
        {LucideIcon && (
          <LucideIcon
            className="size-5 my-auto"
            style={{ color: searchObject?.icon_color }}
          />
        )}

        <h3 className="text-lg font-semibold">{title || name}</h3>

        <Chip color="primary" variant="bordered" size="sm">
          {chipText}
        </Chip>

        <p className="text-start text-sm text-gray-500 w-full">
          <ContentChainLinks
            resource={
              searchObject?.parent as ContentResource & {
                type?: SearchObjectType;
              }
            }
          />
        </p>
      </CardHeader>

      <Divider />

      <CardBody className="w-full flex flex-col gap-2 items-start justify-start max-h-fit mt-auto">
        <p className="text-sm text-gray-600 line-clamp-3 text-start">
          {description}
        </p>

        <CardGovernorates governorates={searchObject?.governorates ?? []} />

        {searchObject?.type === "kpi" && (
          <p className="flex items-end gap-2 p-2">
            <span className="text-4xl font-bold text-black-1 dark:text-gray-6">
              {kpiValueDisplay}
            </span>
            <span className="text">{unit}</span>
          </p>
        )}

        {searchObject?.type === "kpi_with_trends" && (
          <TrendChart
            data={searchObject?.cached_trend_points}
            seriesColor={searchObject?.cached_trend_color}
          />
        )}
      </CardBody>
    </Card>
  );
}
