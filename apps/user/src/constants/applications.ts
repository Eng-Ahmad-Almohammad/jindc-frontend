import type { ReviewPoolContentType } from "@/hooks";

/**
 * Map UI type filter value to API content_type.
 * API expects one of: kpi, kpiwithtrends, dataset, dashboard, topic, section, folder.
 */
export const SELECTED_TYPE_TO_CONTENT_TYPE: Record<
  string,
  ReviewPoolContentType | undefined
> = {
  all: undefined,
  kpi: "kpi",
  dashboard: "dashboard",
  topic: "topic",
  section: "section",
  folder: "folder",
  dataset: "dataset",
  kpiwithtrends: "kpiwithtrends",
};
