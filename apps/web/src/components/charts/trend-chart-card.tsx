"use client";

import { TrendChart } from "@/components";
import { Card, CardBody, CardFooter } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";
import { cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useTheme } from "next-themes";
import React, { useMemo } from "react";

interface TrendChartCardProps {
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
  card: TopicTrendChartType & {
    index: number;
  };
  index: number;
}

export function TrendChartCard({
  selectedChart,
  setSelectedChart,
  card,
  index,
}: TrendChartCardProps) {
  const { lang } = useI18n();
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const isSelected = card?.id === selectedChart?.id;

  const LucideIcon = card?.icon ? getLucideIconComponent(card?.icon) : null;

  const { name, source, unit } = useMemo(() => {
    return {
      name: localize({
        key: "name",
        lang,
        object: card,
      }),
      source: localize({
        key: "source",
        lang,
        object: card,
      }),
      unit: localize({
        key: "unit",
        lang,
        object: card,
      }),
      description: localize({
        key: "description",
        lang,
        object: card,
      }),
      xAxisLabel: localize({
        key: "xAxisLabel",
        lang,
        object: card,
      }),
      yAxisLabel: localize({
        key: "yAxisLabel",
        lang,
        object: card,
      }),
    };
  }, [lang, card]);

  return (
    <Card
      key={card?.id}
      shadow="lg"
      className={cn(
        "bg-white p-4 border border-gray-10 gap-4 justify-between items-center dark:bg-dark-gray-2",
        "flex flex-col md:flex-row",
        "min-h-92 md:min-h-fit",
        isSelected && "bg-gray-6 border-green-3",
        isDark && "bg-gray-8",
      )}
      radius="sm"
      isPressable
      style={{
        order: index + 1,
      }}
      onPress={() => {
        setSelectedChart(
          selectedChart?.id === card?.id
            ? null
            : {
                ...card,
                index: index + 1,
              },
        );
      }}
    >
      <CardBody className="p-2 flex flex-col flex-1 gap-1 w-full h-fit md:flex-2 md:w-fit md:h-full">
        <div className="flex items-center gap-2">
          {LucideIcon && (
            <LucideIcon className="rounded-sm p-2 bg-green-2 text-white size-7" />
          )}
          <p
            className={cn(
              "text-start text-sm",
              isDark ? "text-white" : "text-blue-1",
            )}
          >
            {name}
          </p>
        </div>

        <div className="flex items-center gap-1 mt-4 sm:ps-10 flex-wrap">
          <p className="text-start text-xl font-bold truncate text-ellipsis">
            {card?.cached_value != null
              ? (() => {
                  const value = card.cached_value;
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
              : "-"}
          </p>

          <p
            className={cn(
              "text-start text-xl font-bold truncate text-ellipsis",
              isDark ? "text-white" : "text-gray-13",
            )}
          >
            {unit}
          </p>
        </div>

        <p
          className={cn(
            "text-start text-xs font-light flex items-center gap-1 sm:ps-10",
            isDark ? "text-white" : "text-gray-13",
          )}
        >
          <span>{source}</span>
          <span>{"-"}</span>
          <span>{card?.cached_year}</span>
        </p>
      </CardBody>

      <CardFooter className="flex flex-2 p-1 h-fit w-full items-center justify-center">
        <TrendChart
          data={card?.cached_trend_points}
          seriesColor={card?.cached_trend_color}
          maxHeight={150}
          disableZoom
          showAxisLabels
        />
      </CardFooter>
    </Card>
  );
}
