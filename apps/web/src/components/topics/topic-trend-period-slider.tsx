"use client";

import { Slider } from "@heroui/react";
import { cn } from "@workspace/ui";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";

interface TopicTrendPeriodSliderProps {
  data?: Array<{
    date?: string;
    value?: string;
  }>;
  onRangeChange: (startIndex: number, endIndex: number) => void;
  className?: string;
}

export function TopicTrendPeriodSlider({
  data,
  onRangeChange,
  className,
}: TopicTrendPeriodSliderProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const dataLength = data?.length || 0;
  const maxValue = Math.max(0, dataLength - 1);

  const [value, setValue] = useState<number[]>([0, maxValue]);

  // Initialize slider range when data changes
  useEffect(() => {
    if (dataLength > 0) {
      const newMax = dataLength - 1;
      const newValue = [0, newMax];
      setValue(newValue);
      onRangeChange(0, newMax);
    } else {
      setValue([0, 0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataLength]);

  // Format date for display
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
      const date = new Date(dateStr);
      return date.getFullYear().toString();
    } catch {
      return dateStr;
    }
  };

  const handleChange = (newValue: number | number[]) => {
    const range = Array.isArray(newValue) ? newValue : [newValue];
    setValue(range);
    if (
      range.length === 2 &&
      range[0] !== undefined &&
      range[1] !== undefined
    ) {
      onRangeChange(range[0], range[1]);
    }
  };

  if (dataLength <= 1) {
    return null;
  }

  const startIdx = value[0] ?? 0;
  const endIdx = value[1] ?? maxValue;

  const startDate = data?.[startIdx]?.date
    ? formatDate(data[startIdx].date)
    : "";
  const endDate = data?.[endIdx]?.date ? formatDate(data[endIdx].date) : "";

  return (
    <div className={cn("w-full mt-4 px-2", className)}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className={cn(isDark ? "text-gray-300" : "text-gray-700")}>
            {startDate}
          </span>
          <span className={cn(isDark ? "text-gray-300" : "text-gray-700")}>
            {endDate}
          </span>
        </div>
        <Slider
          size="sm"
          step={1}
          minValue={0}
          maxValue={maxValue}
          value={value}
          onChange={handleChange}
          className="w-full"
          classNames={{
            track: cn("border-none", isDark ? "bg-gray-700" : "bg-gray-200"),
            filler: cn("bg-green-500"),
            thumb: cn("bg-white border-2 border-green-500 shadow-lg"),
          }}
        />
      </div>
    </div>
  );
}
