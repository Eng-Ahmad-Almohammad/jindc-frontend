"use client";

import { TopicTrendChart } from "@/components";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  Tooltip,
  useDisclosure,
} from "@heroui/react";
import { ModalProps } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Maximize2Icon } from "lucide-react";
import React from "react";

interface TopicTrendFullscreenModalProps extends Omit<ModalProps, "children"> {
  data?: Array<{
    date?: string;
    value?: string;
  }>;
  xAxisLabel?: string;
  yAxisLabel?: string;
  seriesName?: string;
  chartType?: "line" | "area";
  showValues?: boolean;
  seriesColor?: string;
}

export function TopicTrendFullscreenModal({
  data,
  xAxisLabel,
  yAxisLabel,
  seriesName,
  chartType = "area",
  showValues = false,
  seriesColor,
  ...props
}: TopicTrendFullscreenModalProps) {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();

  const { chartActions } = locale.web.landingPage;

  return (
    <>
      <Tooltip content={chartActions.fullScreen}>
        <Button
          variant="light"
          size="sm"
          isIconOnly
          startContent={<Maximize2Icon className="size-4" />}
          onPress={onOpen}
        />
      </Tooltip>

      <Modal
        size="full"
        placement="center"
        radius="sm"
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        classNames={{
          closeButton: "translate-x-5",
        }}
        {...props}
      >
        <ModalContent>
          {() => (
            <ModalBody>
              <TopicTrendChart
                data={data}
                xAxisLabel={xAxisLabel}
                yAxisLabel={yAxisLabel}
                seriesName={seriesName}
                showLegend={true}
                showAxisLabels={true}
                chartType={chartType}
                showValues={showValues}
                seriesColor={seriesColor}
                maxHeight={isSmallDevice ? 300 : 700}
              />
            </ModalBody>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
