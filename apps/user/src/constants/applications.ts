import type { ReviewPoolContentType } from "@/hooks/queries/use-get-pool";

/**
 * Map UI type filter value to API content_type (review / assigned pool).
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
  researcher_application: "researcher_application",
  request_data_application: "request_data_application",
  external_entity_excel_application:
    "external_entity_excel_application" as ReviewPoolContentType,
};

/** Some responses still use legacy display strings; pool filter uses snake_case keys. */
const APPLICATION_TYPE_LEGACY_DISPLAY: Record<string, string> = {
  researcher_application: "researcherapplication",
  request_data_application: "requestdataapplication",
  external_entity_excel_application: "externalentityexcelapplication",
  };

export function matchesApplicationContentTypeFilter(
  contentTypeDisplay: string | undefined,
  selectedFilterType: string,
): boolean {
  if (selectedFilterType === "all") return true;
  if (!contentTypeDisplay) return false;
  if (contentTypeDisplay === selectedFilterType) return true;
  const legacy = APPLICATION_TYPE_LEGACY_DISPLAY[selectedFilterType];
  return legacy === contentTypeDisplay;
}

/** Map API display (snake_case or legacy) to keys in SERVICE_TYPE_LABELS / CONTENT_TYPE_LABELS. */
export function normalizeApplicationContentTypeForLabels(type: string): string {
  if (type === "researcher_application") return "researcherapplication";
  if (type === "request_data_application") return "requestdataapplication";
  return type;
}
