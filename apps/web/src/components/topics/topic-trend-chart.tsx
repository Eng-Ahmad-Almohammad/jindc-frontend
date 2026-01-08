"use client";

import { useTopicTrendChartHelper } from "@/hooks";
import { Chart } from "@highcharts/react";
import { Accessibility } from "@highcharts/react/options/Accessibility";
import { cn } from "@workspace/ui";
import Highcharts from "highcharts";
import { useTheme } from "next-themes";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export type ChartType = "line" | "area";

export interface TopicTrendChartRef {
  downloadChart: () => void;
}

interface TopicTrendChartProps {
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
  chartType?: ChartType;
  showValues?: boolean;
  seriesColor?: string;
  maxHeight?: number;
  minHeight?: number;
  disableZoom?: boolean;
}

export const TopicTrendChart = forwardRef<
  TopicTrendChartRef,
  TopicTrendChartProps
>(
  (
    {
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
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<Highcharts.Chart | null>(null);
    const [chartHeight, setChartHeight] = useState<number | undefined>(
      undefined,
    );
    const [isExportModuleLoaded, setIsExportModuleLoaded] = useState(false);
    const { theme } = useTheme();

    const isDark = theme === "dark";

    // Initialize the offline exporting module for client-side export
    useEffect(() => {
      if (typeof window !== "undefined" && !isExportModuleLoaded) {
        import("highcharts/modules/offline-exporting")
          .then((offlineExportingModule) => {
            // The module might export as default or as a named export
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const moduleExport = offlineExportingModule as any;
            const initFunction =
              moduleExport.default ||
              moduleExport ||
              moduleExport.offlineExporting;

            if (initFunction && typeof initFunction === "function") {
              initFunction(Highcharts);
              setIsExportModuleLoaded(true);
            } else {
              // Try direct call if it's already initialized
              setIsExportModuleLoaded(true);
            }
          })
          .catch((error) => {
            console.warn(
              "Failed to load Highcharts offline-exporting module:",
              error,
            );
            // Still allow chart to render even if export fails
            setIsExportModuleLoaded(true);
          });
      }
    }, [isExportModuleLoaded]);

    useImperativeHandle(ref, () => ({
      downloadChart: () => {
        if (chartRef.current && isExportModuleLoaded) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const chart = chartRef.current as any;
          if (chart && typeof chart.exportChart === "function") {
            chart.exportChart(
              {
                type: "image/png",
                filename: "chart",
              },
              {
                chart: {
                  backgroundColor: isDark ? "#1f2937" : "#ffffff",
                },
              },
            );
          }
        }
      },
    }));

    useEffect(() => {
      const updateSize = () => {
        if (containerRef.current) {
          const width = containerRef.current.offsetWidth;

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
    }, [minHeight, maxHeight]);

    const { chartOptions } = useTopicTrendChartHelper({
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
  },
);

TopicTrendChart.displayName = "TopicTrendChart";
