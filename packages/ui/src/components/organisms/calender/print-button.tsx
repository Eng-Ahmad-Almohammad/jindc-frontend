"use client";

import { Button } from "@heroui/react";
import type { Lang } from "@workspace/i18n";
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
  /** Static title for the PDF header (drawn only in the exported file). */
  pdfHeaderTitle?: string;
  /** Called when download starts — prefer this so the title matches the calendar (e.g. FullCalendar date). */
  getPdfHeaderTitle?: () => string;
  pdfHeaderLang?: Lang;
};

export function PrintButton({
  label,
  pdfTargetRef,
  pdfFilename = "calendar.pdf",
  pdfHeaderTitle,
  getPdfHeaderTitle,
  pdfHeaderLang,
}: PrintButtonProps) {
  const { locale } = useI18n();
  const defaultLabel = locale.common.calender.actions.downloadPdf;
  const [isLoading, setIsLoading] = useState(false);

  const handlePress = async () => {
    if (!pdfTargetRef?.current) return;
    setIsLoading(true);
    try {
      const headerTitle = (
        getPdfHeaderTitle?.() ??
        pdfHeaderTitle ??
        ""
      ).trim();
      await downloadPDF(
        pdfTargetRef as React.RefObject<HTMLDivElement>,
        pdfFilename,
        headerTitle
          ? {
              headerTitle,
              headerLang: pdfHeaderLang ?? "en",
            }
          : undefined,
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
