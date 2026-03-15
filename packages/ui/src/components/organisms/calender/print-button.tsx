"use client";

import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { downloadPDF } from "@workspace/utils";
import { FileDown } from "lucide-react";
import type { RefObject } from "react";
import React, { useState } from "react";

type PrintButtonProps = {
  label?: string;
  /** Ref to the element to capture as PDF (e.g. calendar section). Required for PDF download. */
  pdfTargetRef?: RefObject<HTMLDivElement | null>;
  /** Filename for the downloaded PDF. Default: "calendar.pdf" */
  pdfFilename?: string;
};

export function PrintButton({
  label,
  pdfTargetRef,
}: PrintButtonProps) {
  const { locale } = useI18n();
  const defaultLabel = locale.common.calender.actions.downloadPdf;
  const [isLoading, setIsLoading] = useState(false);

  const handlePress = async () => {
    if (!pdfTargetRef?.current) return;
    setIsLoading(true);
    try {
      await downloadPDF(
        pdfTargetRef as React.RefObject<HTMLDivElement>,
      );
    } catch (err) {
      console.error("Failed to download calendar PDF:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      radius="sm"
      variant="bordered"
      color="primary"
      className="px-3 py-2 text-sm"
      startContent={<FileDown className="size-4" />}
      onPress={handlePress}
      isLoading={isLoading}
      isDisabled={isLoading}
    >
      {label ?? defaultLabel}
    </Button>
  );
}
