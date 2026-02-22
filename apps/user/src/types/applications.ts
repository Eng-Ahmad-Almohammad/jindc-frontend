import type { ReviewPoolContentType } from "@/hooks";

/** Map UI type filter value to API content_type (for useGetPool). */
export type SelectedTypeToContentType = Record<
  string,
  ReviewPoolContentType | undefined
>;
