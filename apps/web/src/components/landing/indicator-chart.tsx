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
        const maxHeight = 90;

        setChartHeight(Math.min(width, maxHeight));
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const chartOptions = useMemo(() => {
    // const total = data.reduce((sum, item) => sum + item.y, 0);

    const seriesData = (data || [])?.map((item) => ({
      name: item.name,
      y: item.y,
      color: item.color,
      // custom: {
      //   value: item.value,
      //   percentage: ((item.y / total) * 100).toFixed(2),
      // },
    }));

    return {
      chart: {
        type: "line",
        backgroundColor: "transparent",
        height: chartHeight,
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
      series: [
        {
          type: "line",
          data: seriesData,
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: 170,
            },
          },
        ],
      },
    } as unknown as Options;
  }, [data, chartHeight]);

  return (
    <div
      ref={containerRef}
      className={cn(
        className,
        "w-full flex items-center justify-center overflow-hidden",
      )}
      style={{ maxHeight: "9ppx", maxWidth: "100%", overflow: "hidden" }}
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
