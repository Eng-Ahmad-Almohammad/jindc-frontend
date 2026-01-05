"use client";

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Tooltip,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { AreaChart, BarChart, LineChart } from "lucide-react";
import React from "react";

import { ChartType } from "../topic-trend-chart";

interface TopicTrendChartTypeDropdownProps {
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
}

export function TopicTrendChartTypeDropdown({
  chartType,
  onChartTypeChange,
}: TopicTrendChartTypeDropdownProps) {
  const { locale } = useI18n();
  const { chartActions } = locale.web.landingPage;

  return (
    <Tooltip content={chartActions.chartType}>
      <Dropdown>
        <DropdownTrigger>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            startContent={<BarChart className="size-4" />}
          />
        </DropdownTrigger>

        <DropdownMenu
          aria-label={chartActions.chartType}
          selectedKeys={[chartType]}
          selectionMode="single"
          onSelectionChange={(keys) => {
            const selected = Array.from(keys)[0] as ChartType;
            if (selected) {
              onChartTypeChange(selected);
            }
          }}
        >
          <DropdownItem
            key="line"
            startContent={<LineChart className="size-4" />}
          >
            {chartActions.lineChart}
          </DropdownItem>
          <DropdownItem
            key="area"
            startContent={<AreaChart className="size-4" />}
          >
            {chartActions.areaChart}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </Tooltip>
  );
}
