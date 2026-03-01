import { WorkflowStatus } from "@workspace/types";

import { ContentType } from "./content";
import { Section } from "./sections";

export type Dashboard = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  superset_dashboard_id_ar?: string;
  superset_dashboard_id_en?: string;
  placement?: string;
  is_published?: boolean;
  entity_type?: ContentType;
  entity_id?: string;
  entity_info?: Section;
  created_at?: string;
  updated_at?: string;
  status?: WorkflowStatus;
};

export interface DashboardOwner {
  id: number;
  first_name: string;
  last_name: string;
}

export interface AvailableDashboard {
  id?: number; // Dashboard ID (e.g., 8)
  uuid?: string; // Dashboard UUID (e.g., "04f79081-fb49-7bac-7f14-cc76cd2ad93b")
  dashboard_title?: string; // Dashboard title (e.g., "Sales Dashboard")
  url?: string; // Superset dashboard URL (e.g., "/superset/dashboard/8/")
  thumbnail_url?: string; // Thumbnail URL (e.g., "/api/v1/dashboard/8/thumbnail/...")
  owners?: DashboardOwner[]; // Array of owner objects
  created_on_delta_humanized?: string; // Humanized creation date (e.g., "5 days ago")
  changed_on_delta_humanized?: string; // Humanized last change date (e.g., "4 days ago")
  published?: boolean; // Whether dashboard is published
  status?: string; // Dashboard status (e.g., "published")
}
