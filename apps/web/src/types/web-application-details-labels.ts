"use client";

/**
 * Mirrors `locale.web.applications.applicationDetails` (en/ar).
 * Used where `Locale` union incorrectly narrows nested `applicationDetails`.
 */
export type WebApplicationDetailsLabels = {
  title: string;
  applicationNumber: string;
  reason: string;
  attachment: string;
  downloadAttachment: string;
  service: string;
  directorate: string;
  department: string;
  details: string;
  outputText: string;
  outputAttachments: string;
  downloadFile: string;
  termsAccepted: string;
  updatedAt: string;
  applicationType: string;
  yes: string;
  no: string;
  applicantSection: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  applicationTypes: { request_data: string; researcher: string };
  sectionRequest: string;
  sectionOrganization: string;
  sectionTimeline: string;
  sectionOutcome: string;
  sectionDocuments: string;
};
