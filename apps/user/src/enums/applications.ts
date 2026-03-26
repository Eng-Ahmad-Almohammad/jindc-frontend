export enum ApplicationsStatus {
  AllApplications = "allApplications",
  Picked = "picked",
  Inquiries = "inquiries",
  Completed = "completedApplications",
}

export const VALID_TABS: ApplicationsStatus[] = [
  ApplicationsStatus.AllApplications,
  ApplicationsStatus.Picked,
  ApplicationsStatus.Inquiries,
  ApplicationsStatus.Completed,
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
