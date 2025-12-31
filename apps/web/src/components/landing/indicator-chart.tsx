"use client";

import { Chart } from "@highcharts/react";
import { Accessibility } from "@highcharts/react/options/Accessibility";
import { cn } from "@workspace/ui";
import type { Options } from "highcharts";
import React, { useEffect, useMemo, useRef, useState } from "react";

export function IndicatorChart({
  className,
  data,
}: {
  data?: Array<{
    name?: string;
    y?: number;
    z?: number;
    color?: string;
    value?: string;
    thickness?: number;
  }>;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartHeight, setChartHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const maxHeight = 500;
        const minHeight = 60;

        // Use a fixed height that works well for the chart, but respect max constraints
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
  }, []);

  const chartOptions = useMemo(() => {
    const seriesData = (data || [])?.map((item) => item.y);

    // Create a lighter version of the chart color for the area fill
    const chartColor = "#236962";
    const shadowColor = "#ebf8f7"; // Lighter version with opacity

    return {
      chart: {
        type: "area",
        backgroundColor: "transparent",
        height: chartHeight,
        spacing: [0, 0, 0, 0],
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
        enabled: false,
      },
      xAxis: {
        visible: false,
        labels: {
          enabled: false,
        },
        lineWidth: 0,
        tickLength: 0,
        gridLineWidth: 0,
      },
      yAxis: {
        visible: false,
        labels: {
          enabled: false,
        },
        lineWidth: 0,
        tickLength: 0,
        gridLineWidth: 0,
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
          data: seriesData,
          color: chartColor,
        },
      ],
    } as unknown as Options;
  }, [data, chartHeight]);

  return (
    <div
      ref={containerRef}
      className={cn(
        className,
        "w-full flex items-center justify-center overflow-hidden",
      )}
      style={{
        height: chartHeight ? `${chartHeight}px` : "500px",
        maxHeight: "500px",
        maxWidth: "100%",
        overflow: "hidden",
        minHeight: "60px",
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
