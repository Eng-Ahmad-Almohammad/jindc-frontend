import type { InstructionService } from "./instructions";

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

export type CitizenApplicationOutputAttachment = {
  id: string;
  file: string;
  created_at: string;
};

export type CitizenApplicationOutput = {
  id: string;
  output_text: string;
  attachments: CitizenApplicationOutputAttachment[];
  created_at: string;
  updated_at: string;
};

export type CitizenApplicationCreatedBy = {
  email: string;
  full_name: string;
  phone_number: string;
};

export type CitizenApplication = {
  id: string;
  application_number: string;
  status: CitizenApplicationStatus;
  service?: InstructionService;
  reason: string;
  terms_accepted: boolean;
  proof_document?: string | null;
  service_instruction: string;
  service_instruction_text_en: string;
  service_instruction_text_ar: string;
  created_at: string;
  updated_at: string;
  application_type: "request_data" | "researcher";
  details: string;
  directorate: string;
  directorate_name_en: string;
  directorate_name_ar: string;
  department?: string;
  department_name_en?: string;
  department_name_ar?: string;
  output?: CitizenApplicationOutput | null;
  created_by?: CitizenApplicationCreatedBy | null;
};

export type MyApplicationsParams = {
  search?: string;
  status?: CitizenApplicationStatus;
  application_number?: string;
  created_after?: string;
  created_before?: string;
};
