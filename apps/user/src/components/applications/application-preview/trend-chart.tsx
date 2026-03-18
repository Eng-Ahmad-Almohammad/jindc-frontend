"use client";

import { useTrendChartHelper } from "@/hooks";
import { Chart } from "@highcharts/react";
import { Accessibility } from "@highcharts/react/options/Accessibility";
import { cn } from "@workspace/ui";
import Highcharts from "highcharts";
import React, { useEffect, useRef, useState } from "react";

interface TrendChartProps {
  data?: Array<{ date?: string; value?: string }>;
  className?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  seriesName?: string;
  showLegend?: boolean;
  showAxisLabels?: boolean;
  chartType?: "line" | "area";
  showValues?: boolean;
  seriesColor?: string;
  maxHeight?: number;
  minHeight?: number;
  disableZoom?: boolean;
}

/** Renders a trend chart matching the web app's public viewer display. */
export function TrendChart({
  className,
  data,
  xAxisLabel,
  yAxisLabel,
  seriesName,
  showLegend = false,
  showAxisLabels = false,
  chartType = "area",
  showValues = false,
  seriesColor = "#236962",
  maxHeight = 250,
  minHeight = 150,
  disableZoom = false,
}: TrendChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<Highcharts.Chart | null>(null);
  const [chartHeight, setChartHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const calculatedHeight = Math.max(
          minHeight,
          Math.min(width * 0.6, maxHeight),
        );
        setChartHeight(calculatedHeight);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [minHeight, maxHeight]);

  const { chartOptions } = useTrendChartHelper({
    xAxisLabel,
    yAxisLabel,
    seriesName,
    showLegend,
    showAxisLabels,
    chartType,
    showValues,
    chartHeight,
    chartRef,
    data,
    seriesColor,
    disableZoom,
  });

  return (
    <div
      ref={containerRef}
      className={cn(
        className,
        "w-full flex items-center justify-center overflow-hidden my-auto",
      )}
      style={{
        height: chartHeight ? `${chartHeight}px` : `${maxHeight}px`,
        maxHeight: `${maxHeight}px`,
        minHeight: `${minHeight}px`,
        maxWidth: "100%",
        overflow: "hidden",
      }}
    >
      {chartHeight && (
        <div className="w-full">
          <Chart options={chartOptions} />
          <Accessibility />
        </div>
      )}
    </div>
  );
}
