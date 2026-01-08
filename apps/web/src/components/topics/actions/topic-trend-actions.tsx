"use client";

import {
  ChartType,
  TopicTrendChartRef,
  TopicTrendChartTypeDropdown,
  TopicTrendFullscreenModal,
  TopicTrendTableModal,
} from "@/components";
import { Button, Tooltip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";
import { ToggleLeftIcon, XIcon } from "lucide-react";
import React from "react";

interface TopicTrendActionsProps {
  data?: Array<{
    date?: string;
    value?: string;
  }>;
  xAxisLabel?: string;
  yAxisLabel?: string;
  seriesName?: string;
  seriesColor?: string;
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  showValues: boolean;
  onShowValuesChange: (show: boolean) => void;
  chartRef?: React.RefObject<TopicTrendChartRef>;
  setSelectedChart: (
    chart:
      | (TopicTrendChartType & {
          index: number;
        })
      | null,
  ) => void;
}

export function TopicTrendActions({
  data,
  xAxisLabel,
  yAxisLabel,
  seriesName,
  seriesColor,
  chartType,
  onChartTypeChange,
  showValues,
  onShowValuesChange,
  setSelectedChart,
}: TopicTrendActionsProps) {
  const { locale } = useI18n();
  const iconClassName = "size-4";

  const { chartActions } = locale.web.landingPage;
  const { buttons } = locale.common.global;

  const handleValuesToggle = () => {
    onShowValuesChange(!showValues);
  };

  return (
    <>
      <section className="w-full flex items-center justify-end gap-1 px-10">
        <TopicTrendTableModal data={data} />

        {/* <Tooltip content={chartActions.downloadImage}>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            startContent={<ImageIcon className={iconClassName} />}
            onPress={() => {
              if (chartRef?.current) {
                chartRef?.current?.downloadChart();
              }
            }}
          />
        </Tooltip> */}

        {/* <Tooltip content={chartActions.copyLink}>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            startContent={<Share2Icon className={iconClassName} />}
            onPress={(e) => {
              copyToClipboard("dummyLink", locale);
            }}
          />
        </Tooltip> */}

        <TopicTrendChartTypeDropdown
          chartType={chartType}
          onChartTypeChange={onChartTypeChange}
        />

        <TopicTrendFullscreenModal
          data={data || []}
          xAxisLabel={xAxisLabel}
          yAxisLabel={yAxisLabel}
          seriesName={seriesName}
          chartType={chartType}
          showValues={showValues}
          seriesColor={seriesColor}
        />

        <Tooltip content={chartActions.toggleValues}>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            startContent={<ToggleLeftIcon className={iconClassName} />}
            onPress={handleValuesToggle}
          />
        </Tooltip>

        <Tooltip content={buttons.close}>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            startContent={<XIcon className={iconClassName} />}
            onPress={() => {
              setSelectedChart(null);
            }}
          />
        </Tooltip>
      </section>
    </>
  );
}
