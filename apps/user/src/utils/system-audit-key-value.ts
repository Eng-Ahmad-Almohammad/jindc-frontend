/**
 * Stringifies a cell value for key/value audit tables; objects are JSON-encoded.
 */
export function formatAuditKeyValueCell(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

/**
 * Builds sorted rows of key / display-value for a plain object.
 */
export function getSortedObjectKeyValueRows({
  obj,
  formatValue,
}: {
  obj: Record<string, unknown> | null | undefined;
  formatValue: (value: unknown) => string;
}): { key: string; value: string }[] {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return [];
  return Object.keys(obj)
    .sort()
    .map((key) => ({ key, value: formatValue(obj[key]) }));
}
