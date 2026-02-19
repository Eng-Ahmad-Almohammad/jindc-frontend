import { WorkflowStatus } from "@workspace/types";

export type TrendingKpiPlacement = {
  id?: string;
  place_type?: "main" | "gov";
  place_id?: string;
  place_info?: {
    id?: string;
    type?: "mainpage";
  };
  topic_id?: string;
  topic_info?: {
    id?: string;
    type?: "topic" | "section" | "folder";
    name_en?: string;
    name_ar?: string;
  };
  created_at?: string;
  updated_at?: string;
};

export type TrendingKpi = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  source_en?: string;
  source_ar?: string;
  icon?: string;
  unit_en?: string;
  unit_ar?: string;
  x_axis_label_en?: string;
  x_axis_label_ar?: string;
  y_axis_label_en?: string;
  y_axis_label_ar?: string;
  positive_change_color?: string;
  negative_change_color?: string;
  cached_value?: number | null;
  cached_year?: string;
  cached_trend_points?: Array<{
    date?: string;
    value?: string;
  }>;
  trend_points?: Array<{
    date?: string;
    value?: string;
  }>;
  cached_trend_color?: string;
  superset_chart_id?: string;
  last_cached_at?: string;
  cache_refresh_interval_hours?: number;
  max_cached_trend_points?: number;
  placements_count?: number;
  placements?: TrendingKpiPlacement[];
  status?: WorkflowStatus;
  created_at?: string;
  updated_at?: string;
  created_by?: {
    email?: string;
    full_name?: string;
  };
};
