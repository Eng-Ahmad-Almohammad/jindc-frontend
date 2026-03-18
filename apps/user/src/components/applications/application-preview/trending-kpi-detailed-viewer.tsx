"use client";

import { TrendChart } from "@/components/applications/application-preview/trend-chart";
import { useGetTopicTrendDetails } from "@/hooks";
import { localize, useI18n } from "@workspace/i18n";
import type { TrendingKpi } from "@workspace/types";
import { getLucideIconComponent } from "@workspace/utils";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Spinner,
  Tooltip,
} from "@heroui/react";
import { useTheme } from "next-themes";
import React, { useMemo, useState } from "react";
import { AreaChart, BarChart, LineChart, ToggleLeftIcon } from "lucide-react";

type ChartType = "line" | "area";

interface TrendingKpiDetailedViewerProps {
  trendingKpi: TrendingKpi;
}

/** Renders the expanded trending KPI detailed view matching the web app. */
export function TrendingKpiDetailedViewer({
  trendingKpi,
}: TrendingKpiDetailedViewerProps) {
  const { locale, lang } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isEnabled = !!trendingKpi?.id;

  const { data: topicDetails, isPending } = useGetTopicTrendDetails({
    chartId: trendingKpi?.id ?? "",
    isEnabled,
  });

  const [chartType, setChartType] = useState<ChartType>("area");
  const [showValues, setShowValues] = useState(true);

  const details = locale.user.applications.kpisTrendsDetails as Record<
    string,
    string
  >;
  const sourceOfIntel = details?.sourceOfIntel ?? "Source of intel";
  const year = details?.year ?? "Year";
  const chartTypeLabel = details?.chartType ?? "Chart type";
  const lineChartLabel = details?.lineChart ?? "Line chart";
  const areaChartLabel = details?.areaChart ?? "Area chart";
  const toggleValuesLabel = details?.toggleValues ?? "Toggle values";

  const LucideIcon = trendingKpi?.icon
    ? getLucideIconComponent(trendingKpi.icon)
    : null;

  const { name, source, unit, description, xAxisLabel, yAxisLabel } =
    useMemo(
      () => ({
        name: localize({ key: "name", lang, object: trendingKpi }),
        source: localize({ key: "source", lang, object: trendingKpi }),
        unit: localize({ key: "unit", lang, object: trendingKpi }),
        description: localize({
          key: "description",
          lang,
          object: trendingKpi,
        }),
        xAxisLabel: localize({
          key: "x_axis_label",
          lang,
          object: trendingKpi,
        }),
        yAxisLabel: localize({
          key: "y_axis_label",
          lang,
          object: trendingKpi,
        }),
      }),
      [lang, trendingKpi],
    );

  const seriesColor = useMemo(() => {
    const length =
      topicDetails?.data?.cached_trend_points?.length ||
      topicDetails?.data?.trend_points?.length ||
      0;
    const points =
      topicDetails?.data?.cached_trend_points ??
      topicDetails?.data?.trend_points ??
      [];
    const diff =
      Number(points[length - 1]?.value) - Number(points[length - 2]?.value);
    return diff >= 0
      ? topicDetails?.data?.positive_change_color ??
        trendingKpi?.positive_change_color
      : topicDetails?.data?.negative_change_color ??
        trendingKpi?.negative_change_color;
  }, [topicDetails, trendingKpi]);

  const chartData =
    topicDetails?.data?.trend_points ??
    topicDetails?.data?.cached_trend_points ??
    trendingKpi?.cached_trend_points ??
    [];

  const displayValue =
    topicDetails?.data?.cached_value != null
      ? (() => {
          const value = topicDetails.data.cached_value;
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
      className={`grid bg-white gap-4 transition border-green-3 overflow-hidden dark:bg-dark-gray-2 md:grid-cols-[33%_auto] p-3 min-h-80 border ${isDark ? "bg-gray-8" : ""}`}
    >
      <CardBody className="p-2 sm:h-full flex flex-col">
        <div className="grid grid-rows-[26px_auto] grid-cols-[28px_auto] items-start justify-start gap-x-2">
          {LucideIcon && (
            <LucideIcon className="rounded-sm p-2 bg-green-2 text-white row-span-2 size-7 mt-1" />
          )}

          <p className="text-start text-lg">{name}</p>

          <p className="text-start text-xs font-light flex items-center gap-1 mt-1">
            <span>{source}</span>
            <span>{"-"}</span>
            <span>
              {topicDetails?.data?.cached_year ?? trendingKpi?.cached_year}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-1 mt-4">
          <p className="text-start text-lg">{description}</p>

          <p className="flex items-end">
            <span className="text-start text-3xl font-bold text-green-2">
              {displayValue}
            </span>
            <span className="text-start text-2xl font-bold ms-2">{unit}</span>
          </p>

          <p className="text-start mt-3">
            <span>{sourceOfIntel}</span>
            <span className="mx-1">{": "}</span>
            <span className="text-start text-lg">{source}</span>
          </p>

          <p className="text-start mt-3">
            <span>{year}</span>
            <span className="mx-1">{": "}</span>
            <span className="text-start text-lg">
              {topicDetails?.data?.cached_year ?? trendingKpi?.cached_year}
            </span>
          </p>
        </div>
      </CardBody>

      <CardFooter className="p-1 sm:h-full min-h-100 my-auto">
        {isPending && (
          <Spinner color="primary" size="lg" className="m-auto" />
        )}

        {!isPending && (
          <section className="size-full flex flex-col gap-2">
            <section className="w-full flex items-center justify-end gap-1 px-2">
              <Tooltip content={chartTypeLabel}>
                <Dropdown>
                  <DropdownTrigger>
                    <Button
                      variant="light"
                      size="sm"
                      isIconOnly
                      startContent={<BarChart className="size-4" />}
                    />
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label={chartTypeLabel}
                    selectedKeys={[chartType]}
                    selectionMode="single"
                    onSelectionChange={(keys) => {
                      const selected = Array.from(keys)[0] as ChartType;
                      if (selected) setChartType(selected);
                    }}
                  >
                    <DropdownItem
                      key="line"
                      startContent={<LineChart className="size-4" />}
                    >
                      {lineChartLabel}
                    </DropdownItem>
                    <DropdownItem
                      key="area"
                      startContent={<AreaChart className="size-4" />}
                    >
                      {areaChartLabel}
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </Tooltip>

              <Tooltip content={toggleValuesLabel}>
                <Button
                  variant="light"
                  size="sm"
                  isIconOnly
                  startContent={<ToggleLeftIcon className="size-4" />}
                  onPress={() => setShowValues((v) => !v)}
                />
              </Tooltip>
            </section>

            <TrendChart
              data={chartData}
              xAxisLabel={xAxisLabel ?? undefined}
              yAxisLabel={yAxisLabel ?? undefined}
              seriesName={name ?? undefined}
              showLegend
              showAxisLabels
              chartType={chartType}
              showValues={showValues}
              seriesColor={seriesColor}
            />
          </section>
        )}
      </CardFooter>
    </Card>
  );
}
