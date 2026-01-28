/**
 * Converts a string to a URL-safe slug: lowercased, spaces to hyphens, non-alphanumeric removed.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}
