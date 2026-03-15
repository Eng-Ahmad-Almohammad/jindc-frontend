"use client";
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  cn,
} from "@heroui/react";
import { ArrowUp } from "lucide-react";
import React from "react";

type KpiCardProps = {
  /** KPI title (already localized) */
  title: React.ReactNode;
  /** Icon element with color styling already applied */
  icon: React.ReactNode;
  /** Current KPI value (numeric) */
  currentValue?: number | null;
  /** Localized unit label */
  unit?: React.ReactNode;
  /** Localized label describing the current period (e.g. "آخر سنة مالية") */
  currentPeriodLabel?: React.ReactNode;
  /** Delta/change value compared to previous period */
  change?: number | null;
  /** Color used when change is positive */
  positiveChangeColor?: string;
  /** Color used when change is negative */
  negativeChangeColor?: string;
  /** Localized label for the previous period */
  previousPeriodLabel?: React.ReactNode;
  /** Previous period numeric value */
  previousValue?: number | null;
};

function formatValue(value?: number | null): string {
  if (value == null) return "-";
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
}

export function KpiCard({
  title,
  icon,
  currentValue,
  unit,
  currentPeriodLabel,
  change,
  positiveChangeColor,
  negativeChangeColor,
  previousPeriodLabel,
  previousValue,
}: KpiCardProps) {
  const hasChangeValue = change !== null && change !== undefined;
  const isPositive = hasChangeValue && (change as number) >= 0;
  const changeColor = hasChangeValue
    ? isPositive
      ? positiveChangeColor || "#16a34a"
      : negativeChangeColor || "#dc2626"
    : "#6b7280";

  return (
    <Card
      shadow="lg"
      className={cn(
        "rounded-2xl h-[225px] p-4 flex flex-col gap-3 mx-auto transition ease-soft-spring duration-500",
        "bg-linear-to-l from-white to-white dark:from-gray-8 dark:to-gray-8",
        "hover:-translate-y-1 hover:to-gray-11 hover:w-[95%]",
      )}
    >
      <CardHeader className="flex items-center justify-between gap-2 p-0">
        {icon}

        <h3 className="text-start text-base font-medium text-black-1 dark:text-gray-6 flex-1 line-clamp-2">
          {title}
        </h3>
      </CardHeader>

      <CardBody className="grid grid-cols-3 p-0 items-center overflow-y-visible">
        <div className="flex items-baseline gap-2 col-span-3 text-2xl font-bold text-black-1 dark:text-gray-6">
          <p className="text-start text-3xl">{formatValue(currentValue)}</p>
          {unit && <p className="text-start text-2xl ">{unit}</p>}
        </div>
          <p className="text-start text-sm text-gray-500 col-span-2 dark:text-gray-400">
            {currentPeriodLabel}
          </p>
        

        <div className="flex justify-end">
          <div
            className="flex flex-row-reverse items-center gap-1 p-1 rounded-full text-xs h-fit border"
            style={{
              backgroundColor: `${changeColor}20`,
              borderColor: changeColor,
              color: changeColor,
            }}
          >
            <ArrowUp
              className={cn(
                "size-3",
                hasChangeValue && !isPositive && "rotate-180",
              )}
            />

            <span>
              {hasChangeValue && isPositive ? "+" : ""}
              {hasChangeValue ? change?.toLocaleString() : "-"}
            </span>
          </div>
        </div>
      </CardBody>

      <Divider className="bg-gray-300 visible" />

      <CardFooter className="p-1 text-gray-500 text-sm dark:text-gray-400 flex justify-between items-center">
        <p>{previousPeriodLabel}</p>
        <p>{previousValue != null ? previousValue.toLocaleString() : "-"}</p>
      </CardFooter>
    </Card>
  );
}
