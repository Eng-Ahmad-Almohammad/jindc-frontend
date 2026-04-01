export const CAPTURE_SCALE = 2;

/** Matches `--color-green-1` / Tailwind `green-1` (see repo `styles/globals.css`). */
export const GREEN_1 = "#236962";

export type DownloadPdfOptions = {
  /** Drawn above the capture in the PDF only (never touches the live DOM). */
  headerTitle?: string;
  headerLang?: "ar" | "en";
  /** When true, split long captures across multiple A4 pages. */
  multiPage?: boolean;
  /** Force a background color for capture if needed. */
  backgroundColor?: string;
};

export function composeCanvasWithHeader(
  source: HTMLCanvasElement,
  title: string,
  lang: "ar" | "en",
): HTMLCanvasElement {
  const headerCssPx = 44;
  const headerPx = Math.round(headerCssPx * CAPTURE_SCALE);
  const composed = document.createElement("canvas");
  composed.width = source.width;
  composed.height = source.height + headerPx;
  const ctx = composed.getContext("2d");
  if (!ctx) return source;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, composed.width, composed.height);

  const fontSize = Math.round(18 * CAPTURE_SCALE);
  ctx.font = `600 ${fontSize}px system-ui, "Segoe UI", sans-serif`;
  ctx.fillStyle = GREEN_1;
  ctx.textBaseline = "middle";
  const y = headerPx / 2;
  const pad = Math.round(12 * CAPTURE_SCALE);

  if (lang === "ar") {
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillText(title, composed.width - pad, y);
  } else {
    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.fillText(title, pad, y);
  }

  ctx.drawImage(source, 0, headerPx);
  return composed;
}
