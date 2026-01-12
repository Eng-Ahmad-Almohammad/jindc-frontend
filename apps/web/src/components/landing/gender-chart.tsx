"use client";

import { Chart } from "@highcharts/react";
import { Accessibility } from "@highcharts/react/options/Accessibility";
import { cn } from "@workspace/ui";
import type { Options } from "highcharts";
import { useTheme } from "next-themes";
import React, { useEffect, useMemo, useRef, useState } from "react";

export function GenderChart({
  className,
  data,
}: {
  data: Array<{
    name: string;
    y: number;
    z: number;
    color: string;
    value: string;
    thickness: number;
  }>;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartHeight, setChartHeight] = useState<number | undefined>(undefined);
  const { theme } = useTheme();
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const maxHeight = 248;
        // Use the smaller of width or maxHeight to ensure chart fits
        setChartHeight(Math.min(width, maxHeight));
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const chartOptions = useMemo(() => {
    // Calculate total for percentage calculation
    const total = data.reduce((sum, item) => sum + item.y, 0);

    // Transform data for Highcharts
    const seriesData = data.map((item) => ({
      name: item.name,
      y: item.y,
      color: item.color,
      dataLabels: {
        connectorColor: item.color,
      },
      custom: {
        value: item.value,
        percentage: ((item.y / total) * 100).toFixed(2),
      },
    }));

    return {
      chart: {
        type: "pie",
        backgroundColor: "transparent",
        height: chartHeight,
        style: {
          fontFamily: "Cairo, sans-serif",
        },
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
      plotOptions: {
        pie: {
          innerSize: "60%",
          size: "90%",
          center: ["50%", "50%"],
          dataLabels: {
            enabled: true,

            softConnector: true,
            connectorWidth: 2,
            useHTML: true,
            style: {
              fontSize: "12px",
              fontWeight: "normal",
              textOutline: "none",
              whiteSpace: "nowrap",
              width: "auto",
              color: theme === "dark" ? "text-gray-4" : "#236962",
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter: function (this: any) {
              const point = this.point as Highcharts.Point & {
                custom?: { value: string; percentage: string };
              };
              return `<div style="text-align: center; color:${point.color ? point.color : "#236962"};"><b><span style="font-size:16px;">${point.name}</span></b><br/> <div style="border-top:2px solid ${point.color ? point.color : "#236962"}; margin:2px 0;"></div><span style="font-size:13px;"> ${point.custom?.value || ""}</span><br/>${point.custom?.percentage || ""}%</div>`;
            },
          },
          showInLegend: false,
        },
      },
      series: [
        {
          type: "pie",
          name: "Gender",
          data: seriesData,
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: 640,
            },
            chartOptions: {
              plotOptions: {
                pie: {
                  dataLabels: {
                    distance: 20,
                    style: {
                      fontSize: "12px",
                      whiteSpace: "nowrap",
                    },
                  },
                },
              },
            },
          },
        ],
      },
    } as unknown as Options;
  }, [data, chartHeight, theme]);

  return (
    <div
      ref={containerRef}
      className={cn(
        className,
        "w-full flex items-center justify-center overflow-hidden",
      )}
      style={{ maxHeight: "248px", maxWidth: "100%", overflow: "hidden" }}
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
