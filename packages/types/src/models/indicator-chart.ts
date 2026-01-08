export type TopicTrendChartType = {
  id: string;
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
};
