"use client";

import { TrendChart } from "@/components/applications/application-preview/trend-chart";
import { localize, useI18n } from "@workspace/i18n";
import type { TrendingKpi } from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import { Card, CardBody, CardFooter } from "@heroui/react";
import { useTheme } from "next-themes";
import React, { useMemo } from "react";

interface TrendingKpiViewerProps {
  trendingKpi: TrendingKpi;
}

/** Renders a trending KPI preview matching the web app's public viewer display. */
export function TrendingKpiViewer({ trendingKpi }: TrendingKpiViewerProps) {
  const { lang } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const LucideIcon = trendingKpi?.icon
    ? getLucideIconComponent(trendingKpi.icon)
    : null;

  const { name, source, unit } = useMemo(
    () => ({
      name: localize({
        key: "name",
        lang,
        object: trendingKpi,
      }),
      source: localize({
        key: "source",
        lang,
        object: trendingKpi,
      }),
      unit: localize({
        key: "unit",
        lang,
        object: trendingKpi,
      }),
    }),
    [lang, trendingKpi],
  );

  const seriesColor = useMemo(() => {
    const length = trendingKpi?.cached_trend_points?.length || 0;
    const diff =
      Number(trendingKpi?.cached_trend_points?.[length - 1]?.value) -
      Number(trendingKpi?.cached_trend_points?.[length - 2]?.value);
    return diff >= 0
      ? trendingKpi?.positive_change_color
      : trendingKpi?.negative_change_color;
  }, [trendingKpi]);

  const displayValue =
    trendingKpi?.cached_value != null
      ? (() => {
          const value = trendingKpi.cached_value;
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
        })()
      : "-";

  return (
    <Card
      shadow="lg"
      className={`
        bg-white p-4 border border-gray-10 gap-4 justify-between items-center dark:bg-dark-gray-2
        flex flex-col md:flex-row min-h-92 md:min-h-fit
        ${isDark ? "bg-gray-8" : ""}
      `}
      radius="sm"
    >
      <CardBody className="p-2 flex flex-col flex-1 gap-1 w-full h-fit md:flex-2 md:w-fit md:h-full">
        <div className="flex items-center gap-2">
          {LucideIcon && (
            <LucideIcon className="rounded-sm p-2 bg-green-2 text-white size-7" />
          )}
          <p
            className={`text-start text-sm ${
              isDark ? "text-white" : "text-blue-1"
            }`}
          >
            {name}
          </p>
        </div>

        <div className="flex items-center gap-1 mt-4 sm:ps-10 flex-wrap">
          <p className="text-start text-xl font-bold truncate text-ellipsis">
            {displayValue}
          </p>
          <p
            className={`text-start text-xl font-bold truncate text-ellipsis ${
              isDark ? "text-white" : "text-gray-13"
            }`}
          >
            {unit}
          </p>
        </div>

        <p
          className={`text-start text-xs font-light flex items-center gap-1 sm:ps-10 ${
            isDark ? "text-white" : "text-gray-13"
          }`}
        >
          <span>{source}</span>
          <span>{"-"}</span>
          <span>{trendingKpi?.cached_year}</span>
        </p>
      </CardBody>

      <CardFooter className="flex flex-2 p-1 h-fit w-full items-center justify-center">
        <TrendChart
          data={trendingKpi?.cached_trend_points}
          seriesColor={seriesColor}
          maxHeight={150}
          disableZoom
          showAxisLabels
        />
      </CardFooter>
    </Card>
  );
}
