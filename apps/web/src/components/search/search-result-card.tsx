"use client";

import {
  CardGovernorates,
  ContentChainLinks,
  TopicTrendChart,
} from "@/components";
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

  const { title, name, description, LucideIcon, diff, unit } = useMemo(() => {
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
      diff:
        Number(searchObject?.current_value || 0) -
        Number(searchObject?.previous_value || 0),
    };
  }, [searchObject, lang]);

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
          {sourceLabels[searchObject?.source as keyof typeof sourceLabels]}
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
            <span
              className="text-4xl font-bold"
              style={{
                color:
                  diff > 0
                    ? searchObject?.positive_change_color
                    : diff < 0
                      ? searchObject?.negative_change_color
                      : "black",
              }}
            >
              {diff}
            </span>
            <span className="text">{unit}</span>
          </p>
        )}

        {searchObject?.type === "kpi_with_trends" && (
          <TopicTrendChart
            data={searchObject?.cached_trend_points}
            seriesColor={searchObject?.cached_trend_color}
          />
        )}
      </CardBody>
    </Card>
  );
}
