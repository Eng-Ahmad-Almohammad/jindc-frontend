import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import type { RefObject } from "react";

export async function downloadPDF(pdfRef: RefObject<HTMLDivElement>) {
  if (!pdfRef.current) return;

  const canvas = await html2canvas(pdfRef.current, {
    scale: 2, // جودة أعلى
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  pdf.addImage(imgData, "PNG", 10, 10, pdfWidth - 20, pdfHeight);

  pdf.save("file.pdf");
}
