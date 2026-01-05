"use client";

import { Chart } from "@highcharts/react";
import { Accessibility } from "@highcharts/react/options/Accessibility";
import { cn } from "@workspace/ui";
import type { Options } from "highcharts";
import React, { useEffect, useMemo, useRef, useState } from "react";

const MAX_HEIGHT = 550;
const MIN_HEIGHT = 60;

export function IndicatorChart({
  className,
  data,
  xAxisLabel,
  yAxisLabel,
  seriesName,
  showLegend = false,
  showAxisLabels = false,
}: {
  data?: Array<{
    date?: string;
    value?: string;
  }>;
  className?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  seriesName?: string;
  showLegend?: boolean;
  showAxisLabels?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartHeight, setChartHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;

        // Use a fixed height that works well for the chart, but respect max constraints
        const calculatedHeight = Math.max(
          MIN_HEIGHT,
          Math.min(width * 0.6, MAX_HEIGHT),
        );
        setChartHeight(calculatedHeight);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const chartOptions = useMemo(() => {
    const seriesData = (data || [])?.map((item) => Number(item?.value));
    const categories = (data || [])?.map((item) =>
      item?.date ? new Date(item?.date)?.getFullYear() : "",
    );

    // Create a lighter version of the chart color for the area fill
    const chartColor = "#236962";
    const shadowColor = "#ebf8f7"; // Lighter version with opacity

    return {
      chart: {
        type: "area",
        backgroundColor: "transparent",
        height: chartHeight,
        spacing: [10, 0, 0, 0],
        marginTop: 20,
      },
      title: {
        text: undefined,
      },
      credits: {
        enabled: false,
      },
      tooltip: {
        enabled: false,
      },
      legend: {
        enabled: showLegend,
        align: "center",
        verticalAlign: "bottom",
        layout: "horizontal",
      },
      xAxis: {
        visible: showAxisLabels,
        labels: {
          enabled: showAxisLabels,
          style: {
            color: "#666",
            fontSize: "12px",
          },
        },
        title: {
          text: xAxisLabel || "",
          style: {
            color: "#333",
            fontSize: "14px",
            fontWeight: "bold",
          },
        },
        categories: categories.length > 0 ? categories : undefined,
        lineWidth: 1,
        lineColor: "#e0e0e0",
        tickLength: 5,
        gridLineWidth: 0,
      },
      yAxis: {
        visible: showAxisLabels,
        labels: {
          enabled: true,
          style: {
            color: "#666",
            fontSize: "12px",
          },
        },
        title: {
          text: yAxisLabel || "",
          style: {
            color: "#333",
            fontSize: "14px",
            fontWeight: "bold",
          },
        },
        lineWidth: 1,
        lineColor: "#e0e0e0",
        tickLength: 5,
        gridLineWidth: 1,
        gridLineColor: "#f0f0f0",
      },
      plotOptions: {
        area: {
          fillColor: shadowColor,
          lineColor: chartColor,
          lineWidth: 1,
          threshold: 0,
          marker: {
            enabled: false,
          },
          enableMouseTracking: false,
        },
      },
      series: [
        {
          type: "area",
          name: seriesName || "Value",
          data: seriesData,
          color: chartColor,
        },
      ],
    } as unknown as Options;
  }, [
    data,
    chartHeight,
    xAxisLabel,
    yAxisLabel,
    seriesName,
    showLegend,
    showAxisLabels,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn(
        className,
        "w-full flex items-center justify-center overflow-hidden my-auto",
      )}
      style={{
        height: chartHeight ? `${chartHeight}px` : `${MAX_HEIGHT}px`,
        maxHeight: `${MAX_HEIGHT}px`,
        maxWidth: "100%",
        overflow: "hidden",
        minHeight: `${MIN_HEIGHT}px`,
      }}
    >
      {chartHeight && (
        <>
          <Chart options={chartOptions} />
          <Accessibility />
        </>
      )}
    </div>
  );
}
