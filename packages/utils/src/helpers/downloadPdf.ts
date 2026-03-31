import {
  CAPTURE_SCALE,
  type DownloadPdfOptions,
  composeCanvasWithHeader,
} from "@workspace/utils";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import type { RefObject } from "react";

export async function downloadPDF(
  pdfRef: RefObject<HTMLDivElement>,
  filename = "file.pdf",
  options?: DownloadPdfOptions,
) {
  if (!pdfRef.current) return;

  const canvas = await html2canvas(pdfRef.current, {
    scale: CAPTURE_SCALE, 
    useCORS: true,
  });

  const finalCanvas =
    options?.headerTitle && options.headerTitle.trim() !== ""
      ? composeCanvasWithHeader(
          canvas,
          options.headerTitle,
          options.headerLang ?? "en",
        )
      : canvas;

  const imgData = finalCanvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (finalCanvas.height * pdfWidth) / finalCanvas.width;
  pdf.addImage(imgData, "PNG", 10, 10, pdfWidth - 20, pdfHeight);

  pdf.save(filename);
}
