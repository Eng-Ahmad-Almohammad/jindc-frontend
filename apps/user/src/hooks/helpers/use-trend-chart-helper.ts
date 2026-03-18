"use client";

import { HighchartsOptionsType } from "@highcharts/react";
import { useI18n } from "@workspace/i18n";
import { useTheme } from "next-themes";
import type Highcharts from "highcharts";
import { RefObject, useMemo } from "react";

/** Builds Highcharts options for trend chart display. */
export function useTrendChartHelper({
  data = [],
  xAxisLabel,
  yAxisLabel,
  seriesName,
  showLegend,
  showAxisLabels,
  chartType,
  showValues,
  chartHeight,
  chartRef,
  seriesColor,
  disableZoom,
}: {
  data?: Array<{ date?: string; value?: string }>;
  xAxisLabel?: string;
  yAxisLabel?: string;
  seriesName?: string;
  seriesColor?: string;
  showLegend?: boolean;
  showAxisLabels?: boolean;
  chartType?: "line" | "area";
  showValues?: boolean;
  chartHeight?: number;
  chartRef: RefObject<Highcharts.Chart | null>;
  disableZoom?: boolean;
}) {
  const { locale, lang } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const chartOptions = useMemo(() => {
    const seriesData = (data || [])?.map((item) => Number(item?.value));
    const categories = (data || [])?.map((item) =>
      item?.date ? new Date(item?.date)?.getFullYear() : "",
    );

    const chartColor = seriesColor || "#236962";
    const shadowColor = isDark ? `${chartColor}99` : `${chartColor}1A`;
    const isAreaChart = chartType === "area";

    return {
      chart: {
        type: chartType,
        backgroundColor: "transparent",
        height: chartHeight,
        spacing: [10, 0, 0, 0],
        marginTop: 20,
        style: { fontFamily: "Cairo, sans-serif" },
        events: {
          load: function (this: Highcharts.Chart) {
            chartRef.current = this;
          },
        },
        ...(!disableZoom
          ? {
              zooming: { type: "x" as const },
            }
          : {}),
      },
      title: { text: undefined },
      credits: { enabled: false },
      tooltip: { enabled: false },
      legend: {
        enabled: showLegend,
        align: "center",
        verticalAlign: "bottom",
        layout: "horizontal",
      },
      xAxis: {
        visible: showAxisLabels,
        labels: { enabled: showAxisLabels, style: { color: "#666", fontSize: "12px" } },
        title: { text: xAxisLabel || "" },
        categories: categories.length > 0 ? categories : undefined,
        lineWidth: 1,
        lineColor: "#e0e0e0",
        tickLength: 5,
        gridLineWidth: 0,
      },
      yAxis: {
        visible: showAxisLabels,
        labels: { enabled: true, style: { color: "#666", fontSize: "12px" } },
        title: { text: yAxisLabel || "" },
        lineWidth: 1,
        lineColor: "#e0e0e0",
        tickLength: 5,
        gridLineWidth: 1,
        gridLineColor: "#f0f0f0",
      },
      plotOptions: {
        area: {
          fillColor: isAreaChart ? shadowColor : "transparent",
          lineColor: chartColor,
          lineWidth: 2,
          threshold: 0,
          marker: { enabled: showValues, radius: showValues ? 4 : 0 },
          enableMouseTracking: false,
          dataLabels: { enabled: showValues },
        },
        line: {
          lineColor: chartColor,
          lineWidth: 2,
          marker: { enabled: showValues, radius: showValues ? 4 : 0 },
          enableMouseTracking: false,
          dataLabels: { enabled: showValues },
        },
      },
      series: [
        {
          type: chartType,
          name: seriesName || "Value",
          data: seriesData,
          color: chartColor,
        },
      ],
      exporting: { enabled: true },
      lang: {
        locale: lang || "ar",
        resetZoom: locale?.common?.global?.buttons?.resetZoom,
      },
    } as unknown as HighchartsOptionsType;
  }, [
    data,
    chartHeight,
    xAxisLabel,
    yAxisLabel,
    seriesName,
    seriesColor,
    showLegend,
    showAxisLabels,
    chartType,
    showValues,
    chartRef,
    disableZoom,
    isDark,
    locale,
    lang,
  ]);

  return { chartOptions };
}
