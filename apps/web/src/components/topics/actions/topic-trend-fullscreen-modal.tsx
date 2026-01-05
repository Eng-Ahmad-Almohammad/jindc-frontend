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
}

export function TopicTrendFullscreenModal({
  data,
  xAxisLabel,
  yAxisLabel,
  seriesName,
  chartType = "area",
  showValues = false,
  ...props
}: TopicTrendFullscreenModalProps) {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const { locale } = useI18n();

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
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        {...props}
      >
        <ModalContent>
          {() => (
            <>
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
                />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
