import { WorkflowStatus } from "@workspace/types";

export type KPI = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  superset_chart_id?: string;
  refresh_period?: "year" | "quarter";
  current_year?: string;
  current_quarter?: string;
  positive_change_color?: string;
  negative_change_color?: string;
  current_value?: string;
  previous_value?: string;
  cached_value?: string;
  last_snapshot_date?: string;
  icon?: string;
  icon_color?: string;
  unit_en?: string;
  unit_ar?: string;
  status?: WorkflowStatus;
  placements_count?: number;
  placements?: KPIPlacement[];
  created_at?: string;
  updated_at?: string;

  currentValue?: number;
  previousValue?: number | null;
  change?: number | null; // Plain change (current - previous)
  changeColor?: string | null; // positive_change_color or negative_change_color
};

export type KPIPlacement = {
  id?: string;
  entity_type?: "main" | "gov";
  entity_id?: string;
  entity_info?: {
    id?: string;
    type?: "mainpage" | "govpage";
  };
  created_at?: string;
  updated_at?: string;
};

export type AvailableChart = {
  id: number;
  slice_name: string;
  viz_type: "big_number_total";
};
