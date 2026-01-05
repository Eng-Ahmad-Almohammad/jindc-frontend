"use client";

import { Card, CardBody, CardFooter } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { IndicatorChartType } from "@workspace/types";
import { cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

import { IndicatorChart } from "./indicator-chart";

interface IndicatorChartCardProps {
  selectedIndicator:
    | (IndicatorChartType & {
        index: number;
      })
    | null;
  setSelectedIndicator: (
    indicator:
      | (IndicatorChartType & {
          index: number;
        })
      | null,
  ) => void;
  card: IndicatorChartType & {
    index: number;
  };
  index: number;
}

export function IndicatorChartCard({
  selectedIndicator,
  setSelectedIndicator,
  card,
  index,
}: IndicatorChartCardProps) {
  const { lang } = useI18n();

  const isSelected = card?.id === selectedIndicator?.id;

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
      className={cn(
        "bg-white p-4 flex flex-col border border-gray-10 gap-4 justify-between items-center sm:flex-row",
        isSelected && "bg-gray-6 border-green-3",
      )}
      shadow="sm"
      radius="sm"
      isPressable
      style={{
        order: index + 1,
      }}
      onPress={() => {
        setSelectedIndicator(
          selectedIndicator?.id === card?.id
            ? null
            : {
                ...card,
                index: index + 1,
              },
        );
      }}
    >
      <CardBody className="p-2 flex flex-col gap-1 ">
        <div className="flex items-center gap-2">
          {LucideIcon && (
            <LucideIcon className="rounded-sm p-2 bg-green-2 text-white size-7" />
          )}
          <p className="text-start text-sm text-blue-1">{name}</p>
        </div>

        <div className="flex items-center gap-1 mt-4 sm:ps-10 flex-wrap">
          <p className="text-start text-lg font-bold truncate text-ellipsis">{card?.cached_value}</p>

          <p className="text-start text-xs text-gray-13 font-light truncate text-ellipsis">{unit}</p>
        </div>

        <p className="text-start text-xs text-gray-13 font-light flex items-center gap-1 sm:ps-10">
          <span>{source}</span>
          <span>{"-"}</span>
          <span>{card?.cached_year}</span>
        </p>
      </CardBody>

      <CardFooter className="p-0 sm:h-fit">
        <IndicatorChart data={card?.cached_trend_points} />
      </CardFooter>
    </Card>
  );
}
