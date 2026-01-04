"use client";

import { Card, CardBody, CardFooter } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { IndicatorChartType } from "@workspace/types";
import { cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { DollarSign } from "lucide-react";
import React, { useMemo } from "react";

import { IndicatorChart } from "./indicator-chart";

interface IndicatorChartDetailedCard {
  selectedIndicator:
    | (IndicatorChartType & {
        index: number;
      })
    | null;
  className?: string;
  dataLength: number;
}

export function IndicatorChartDetailedCard({
  selectedIndicator,
  className,
  dataLength,
}: IndicatorChartDetailedCard) {
  const { locale, lang } = useI18n();
  const { isSmallDevice } = useWindowSize();

  const { numbers } = locale.common.global;
  const { totalGDB, year, sourceOfIntel } =
    locale.web.landingPage.chartIndicators;

  const LucideIcon = selectedIndicator?.icon
    ? getLucideIconComponent(selectedIndicator?.icon)
    : null;

  const { name, source } = useMemo(() => {
    return {
      name: localize({
        key: "name",
        lang,
        object: selectedIndicator,
      }),
      source: localize({
        key: "source",
        lang,
        object: selectedIndicator,
      }),
      unit: localize({
        key: "unit",
        lang,
        object: selectedIndicator,
      }),
      description: localize({
        key: "description",
        lang,
        object: selectedIndicator,
      }),
      xAxisLabel: localize({
        key: "xAxisLabel",
        lang,
        object: selectedIndicator,
      }),
      yAxisLabel: localize({
        key: "yAxisLabel",
        lang,
        object: selectedIndicator,
      }),
    };
  }, [lang, selectedIndicator]);

  return (
    <Card
      className={cn(
        "grid bg-white gap-4 transition z-50 border-green-3 overflow-hidden",
        "md:grid-cols-[33%_auto]",
        selectedIndicator ? "p-4 min-h-80 border" : "max-h-0 p-0",
        className,
      )}
      style={{
        order: selectedIndicator?.index
          ? isSmallDevice || selectedIndicator?.index % 2 === 0
            ? selectedIndicator?.index
            : selectedIndicator?.index + 1
          : dataLength + 2,
      }}
    >
      <CardBody className="p-0 sm:h-full flex flex-col">
        <div className="grid grid-rows-[26px_auto] grid-cols-[28px_auto] items-start justify-start gap-x-2">
          {LucideIcon && (
            <LucideIcon className="rounded-sm p-2 bg-green-2 row-span-2 text-white size-7 mt-1" />
          )}

          <p className="text-start text-lg text-blue-1">{name}</p>

          <p className="text-start text-xs text-gray-13 font-light flex items-center gap-1 mt-1">
            <span>{source}</span>
            <span>{"-"}</span>
            <span>{selectedIndicator?.cached_year}</span>
          </p>
        </div>

        <div className="flex flex-col gap-1 mt-4">
          <p className="text-start text-lg">{totalGDB}</p>

          <p className="flex items-center gap-1">
            <span className="text-start text-3xl font-bold text-green-2">
              {selectedIndicator?.cached_value}
            </span>

            <DollarSign className="size-7 text-green-2" />

            <p className="text-start text-base text-gray-13 font-light ms-2">
              {numbers?.billion}
            </p>
          </p>

          <p className="text-start mt-3 text-gray-14">
            <span>{sourceOfIntel}</span>
            <span>{": "}</span>
          </p>

          <p className="text-start text-gray-1">{source}</p>

          <p className="text-start mt-3 text-gray-1">
            <span>{year}</span>
            <span>{": "}</span>
          </p>

          <p className="text-start text-gray-1">
            {selectedIndicator?.cached_year}
          </p>
        </div>
      </CardBody>

      <CardFooter className="p-0 sm:h-full">
        <IndicatorChart data={selectedIndicator?.cached_trend_points} />
      </CardFooter>
    </Card>
  );
}
