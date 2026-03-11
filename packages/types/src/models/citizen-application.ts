export type CitizenApplicationStatus =
  | "draft"
  | "submitted"
  | "active"
  | "paused"
  | "completed"
  | "cancelled"
  | "rejected"
  | "failed"
  | "archived";

export type CitizenApplication = {
  id: string;
  application_number: string;
  status: CitizenApplicationStatus;
  reason: string;
  terms_accepted: boolean;
  proof_document: string;
  service_instruction: string;
  service_instruction_text_en: string;
  service_instruction_text_ar: string;
  created_at: string;
  updated_at: string;
};

export type MyApplicationsParams = {
  search?: string;
  status?: CitizenApplicationStatus;
  application_number?: string;
  created_after?: string;
  created_before?: string;
};
