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
    onclone: (_clonedDoc: Document, clonedElement: HTMLElement) => {
      clonedElement.querySelectorAll<HTMLElement>('[lang="ar"]').forEach((el) => {
        el.style.letterSpacing = "0";
        el.style.fontVariantLigatures = "normal";
      });
    },
  });

  const finalCanvas =
    options?.headerTitle && options.headerTitle.trim() !== ""
      ? composeCanvasWithHeader(
          canvas,
          options.headerTitle,
          options.headerLang ?? "en",
        )
      : canvas;

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pdfWidth - margin * 2;
  const contentHeightMm = pageHeight - margin * 2;

  const imgHeightMm =
    (finalCanvas.height * contentWidth) / finalCanvas.width;

  if (!options?.multiPage) {
    const imgData = finalCanvas.toDataURL("image/png");
    pdf.addImage(imgData, "PNG", margin, margin, contentWidth, imgHeightMm);
    pdf.save(filename);
    return;
  }

  /** Max canvas height per page so the scaled slice fits `contentHeightMm` (avoids repeating one full image with negative Y). */
  const maxPxPerPage = Math.max(
    1,
    Math.floor((contentHeightMm * finalCanvas.height) / imgHeightMm),
  );

  let offsetY = 0;
  let pageIndex = 0;

  while (offsetY < finalCanvas.height) {
    if (pageIndex > 0) {
      pdf.addPage();
    }

    const slicePx = Math.min(maxPxPerPage, finalCanvas.height - offsetY);

    const sliceCanvas = document.createElement("canvas");
    sliceCanvas.width = finalCanvas.width;
    sliceCanvas.height = slicePx;
    const ctx = sliceCanvas.getContext("2d");
    if (!ctx) {
      break;
    }

    ctx.drawImage(
      finalCanvas,
      0,
      offsetY,
      finalCanvas.width,
      slicePx,
      0,
      0,
      finalCanvas.width,
      slicePx,
    );

    const sliceImgData = sliceCanvas.toDataURL("image/png");
    const sliceHeightMm = (slicePx / finalCanvas.height) * imgHeightMm;
    pdf.addImage(sliceImgData, "PNG", margin, margin, contentWidth, sliceHeightMm);

    offsetY += slicePx;
    pageIndex += 1;
  }

  pdf.save(filename);
}
