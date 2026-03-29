export enum ApplicationsStatus {
  AllApplications = "allApplications",
  Picked = "picked",
  Inquiries = "inquiries",
}

export const VALID_TABS: ApplicationsStatus[] = [
  ApplicationsStatus.AllApplications,
  ApplicationsStatus.Picked,
  ApplicationsStatus.Inquiries,
];

export const VALID_TYPES = [
  "all",
  "kpi",
  "dashboard",
  "topic",
  "section",
  "folder",
  "dataset",
  "kpiwithtrends",
  "researcher_application",
  "request_data_application",
] as const;

export type ApplicationTypeKey = (typeof VALID_TYPES)[number];
