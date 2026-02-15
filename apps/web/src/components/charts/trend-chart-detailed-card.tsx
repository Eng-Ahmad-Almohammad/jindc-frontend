"use client";

import { TrendChart, TrendChartActions } from "@/components";
import { useGetTopicTrendDetails } from "@/hooks";
import { Card, CardBody, CardFooter, Spinner } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";
import { cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useTheme } from "next-themes";
import React, { useMemo, useRef, useState } from "react";

import { ChartType, TrendChartRef } from "./trend-chart";

interface TrendChartDetailedCardProps {
  selectedChart:
    | (TopicTrendChartType & {
        index: number;
      })
    | null;
  setSelectedChart: (
    chart:
      | (TopicTrendChartType & {
          index: number;
        })
      | null,
  ) => void;
  className?: string;
  dataLength: number;
}

export function TrendChartDetailedCard({
  selectedChart,
  setSelectedChart,
  className,
  dataLength,
}: TrendChartDetailedCardProps) {
  const { locale, lang } = useI18n();
  const { isSmallDevice } = useWindowSize();
  const { data: topicDetails, isPending } = useGetTopicTrendDetails({
    chartId: selectedChart?.id || "",
    isEnabled: !!selectedChart?.id,
  });
  const [chartType, setChartType] = useState<ChartType>("area");
  const [showValues, setShowValues] = useState(true);
  const chartRef = useRef<TrendChartRef>(null);
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const { year, sourceOfIntel } = locale.web.landingPage.chartIndicators;

  const LucideIcon = selectedChart?.icon
    ? getLucideIconComponent(selectedChart?.icon)
    : null;

  const { name, source, unit, description, xAxisLabel, yAxisLabel } =
    useMemo(() => {
      return {
        name: localize({
          key: "name",
          lang,
          object: selectedChart,
        }),
        source: localize({
          key: "source",
          lang,
          object: selectedChart,
        }),
        unit: localize({
          key: "unit",
          lang,
          object: selectedChart,
        }),
        description: localize({
          key: "description",
          lang,
          object: selectedChart,
        }),
        xAxisLabel: localize({
          key: "x_axis_label",
          lang,
          object: selectedChart,
        }),
        yAxisLabel: localize({
          key: "y_axis_label",
          lang,
          object: selectedChart,
        }),
      };
    }, [lang, selectedChart]);

  const seriesColor = useMemo(() => {
    const diff =
      Number(topicDetails?.data?.cached_trend_points?.[0]?.value) -
      Number(topicDetails?.data?.cached_trend_points?.[1]?.value);

    if (diff > 0) {
      return topicDetails?.data?.positive_change_color;
    } else if (diff < 0) {
      return topicDetails?.data?.negative_change_color;
    }

    return topicDetails?.data?.cached_trend_color;
  }, [topicDetails]);

  return (
    <Card
      shadow="lg"
      className={cn(
        "grid bg-white gap-4 transition z-50 border-green-3 overflow-hidden dark:bg-dark-gray-2",
        "md:grid-cols-[33%_auto]",
        isDark && "bg-gray-8",
        selectedChart ? "p-3 min-h-80 border" : "max-h-0 p-0",
        className,
      )}
      style={{
        order: selectedChart?.index
          ? isSmallDevice || selectedChart?.index % 2 === 0
            ? selectedChart?.index
            : selectedChart?.index + 1
          : dataLength + 2,
      }}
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
            <span>{topicDetails?.data?.cached_year}</span>
          </p>
        </div>

        <div className="flex flex-col gap-1 mt-4">
          <p className="text-start text-lg">{description}</p>

          <p className="flex items-end">
            <span className="text-start text-3xl font-bold text-green-2">
              {topicDetails?.data?.cached_value != null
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
                : "0"}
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
              {selectedChart?.cached_year}
            </span>
          </p>
        </div>
      </CardBody>

      <CardFooter className="p-1 sm:h-full min-h-100 my-auto">
        {isPending && <Spinner color="primary" size="lg" className="m-auto" />}

        {!isPending && (
          <section className="size-full flex flex-col gap-2">
            <TrendChartActions
              data={topicDetails?.data?.trend_points}
              xAxisLabel={xAxisLabel || undefined}
              yAxisLabel={yAxisLabel || undefined}
              seriesName={name || undefined}
              seriesColor={seriesColor}
              chartType={chartType}
              onChartTypeChange={setChartType}
              showValues={showValues}
              onShowValuesChange={setShowValues}
              chartRef={chartRef as React.RefObject<TrendChartRef>}
              setSelectedChart={setSelectedChart}
            />

            <TrendChart
              ref={chartRef}
              data={topicDetails?.data?.trend_points}
              xAxisLabel={xAxisLabel || undefined}
              yAxisLabel={yAxisLabel || undefined}
              seriesName={name || undefined}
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
