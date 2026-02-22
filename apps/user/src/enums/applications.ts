export enum ApplicationsStatus {
  AllApplications = "allApplications",
  Picked = "picked",
}

export const VALID_TABS: ApplicationsStatus[] = [
  ApplicationsStatus.AllApplications,
  ApplicationsStatus.Picked,
];

export const VALID_TYPES = [
  "all",
  "kpis",
  "dashboards",
  "topics",
  "sections",
] as const;

export type ApplicationTypeKey = (typeof VALID_TYPES)[number];
