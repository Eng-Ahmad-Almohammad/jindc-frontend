import { SectionMetadata } from "./sections";
import { TopicMetadata } from "./topics";

export interface ReviewPoolItem {
  id: string;
  content_type?: string;
  content_object_detail?: Record<string, unknown> | null;
  content_type_display?: string;
  object_id?: string;
  content_name_en?: string | null;
  content_name_ar?: string | null;
  workflow?: string;
  current_step?: string;
  status?: string;
  assignment_status?: "unassigned" | "assigned";
  submitted_at?: string | null;
  submitted_by?: string | null;
  last_activity?: string | null;
}

export interface ReviewPoolNote {
  id: string;
  action_type?: string;
  action_type_display?: string;
  notes?: string;
  actor_name?: string;
  timestamp?: string;
}

export interface ReviewPoolAvailableAction {
  id: string;
  action_name_en?: string;
  action_name_ar?: string;
  action_type?: string;
  action_status?: string;
  payload_capabilities?: string[] | null;
  payload_required_fields?: string[] | null;
  next_step_id?: string | null;
  created_at?: string;
  updated_at?: string;
}
export type ReviewPoolPlacement = {
  created_at?: string;
  id?: string;
  place_id?: string;
  place_type?: "main" | "gov" | "topic";
  place_info?: {
    id?: string;
    type?: "mainpage" | "govpage";
  };
  topic_info?: {
    id?: string;
    name_en?: string;
    name_ar?: string;
    type?: "topic" | "section";
  };
  entity_id?: string;
  entity_info?: {
    code?: string;
    id?: string;
    name_en?: string;
    name_ar?: string;
  };
  entity_type?: string;
};
export interface ReviewPoolDetail {
  id: string;
  workflow?: string;
  workflow_version?: number;
  current_step?: string;
  status: string;
  assigned_to?: string | null;
  assignment_status?: "unassigned" | "assigned";
  assigned_at: string | null;
  submitted_by?: string | null;
  submitted_at: string | null;
  started_at: string | null;
  completed_at: string | null;
  published_at: string | null;
  content_type: string;
  content_type_display: string;
  object_id: string;
  content_object_detail?: Record<string, unknown> | null;
  notes: ReviewPoolNote[];
  last_activity: string | null;
  available_actions?: ReviewPoolAvailableAction[];
}
export type ReviewPoolAssignmentResponse = {
  id: string;
  content_type: string;
  object_id: string;
  workflow: string;
  workflow_version: number;
  current_step: string;
  status: string;
  started_at: string | null;
  completed_at: string | null;
  published_at: string | null;
  submitted_by: string | null;
  submitted_at: string | null;
  assigned_to: string | null;
  assigned_at: string | null;
  assignment_status: string;
  metadata: Record<string, unknown>;
  priority: unknown;
  last_activity: string | null;
};

export type ContentDetail = {
  current_value?: number | string | null;
  change_from_previous?: number | string | null;
  previous_value?: number | string | null;
  previous_value_period?: string | null;
  target_value?: number | string | null;
  gap?: number | string | null;
  classification?: string[] | null;
  liaison_officer_role?: {
    name_ar?: string | null;
    name?: string | null;
  };
  directorate?: {
    name_ar?: string | null;
    name_en?: string | null;
  };
  icon?: string;
  refresh_period?: string | null;
  positive_change_color?: string | null;
  negative_change_color?: string | null;
  description_en?: string | null;
  description_ar?: string | null;
  unit?: string | null;
  icon_color?: string | null;
  name_en?: string | null;
  name_ar?: string | null;
  note?: string | null;
  topic_metadata?: TopicMetadata;
  placements?: ReviewPoolPlacement[];
  metadata?: SectionMetadata;
  parent?: {
    id?: string;
    name_en?: string;
    name_ar?: string;
  };
  current_year?: string | null;
  current_quarter?: string | null;
  reason?: string | null;
  created_by?: {
    email?: string | null;
    phone_number?: string | null;
  };
  proof_document?: string | null;
  application_number?: string | null;
  directorate_name_ar?: string | null;
  directorate_name_en?: string | null;
  data_description_ar?: string | null;
  data_description_en?: string | null;
  purpose_ar?: string | null;
  purpose_en?: string | null;
  service_instruction_text_ar?: string | null;
  service_instruction_text_en?: string | null;
  directorate_name?: string | null;
  details?: string | null;
  template_files?: [{
    id?: string;
    file?: string | null;
  }];
  filled_excel_files?: [{
    id?: string;
    file?: string | null;
  }];
};

export type DetailsWithContent = ReviewPoolItem & {
  content_object_detail?: Record<string, unknown> | null;
};
