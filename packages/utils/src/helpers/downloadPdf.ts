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
    backgroundColor: options?.backgroundColor,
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
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pdfWidth - 20;
  const imgHeight = (finalCanvas.height * imgWidth) / finalCanvas.width;

  if (!options?.multiPage) {
    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
    pdf.save(filename);
    return;
  }

  let heightLeft = imgHeight;
  let position = 10;

  pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
  heightLeft -= pageHeight - 20;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight + 10;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight - 20;
  }

  pdf.save(filename);
}
