export function kebabToPascal(text: string): string {
  return text
    .toLowerCase()
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

/**
 * Derives a display file name from an application output download API path
 * (segment before the trailing `/download/`).
 */
export function fileNameFromApplicationDownloadPath(filePath: string): string {
  const trimmed = filePath.replace(/\/$/, "");
  const segments = trimmed.split("/");
  const downloadIdx = segments.lastIndexOf("download");
  const name =
    downloadIdx > 0 ? segments[downloadIdx - 1] : segments[segments.length - 1];
  return name || "file";
}
