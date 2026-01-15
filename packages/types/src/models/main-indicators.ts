export type RefreshPeriod = "year" | "quarter" | "month" | undefined;

export type MainIndicator = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  icon?: string; // Lucide icon name
  icon_color?: string; // Hex color code
  unit_ar?: string;
  unit_en?: string;
  currentValue?: number;
  previousValue?: number | null;
  change?: number | null; // Plain change (current - previous)
  changeColor?: string | null; // positive_change_color or negative_change_color
  refresh_period?: "year" | "quarter" | "month";
};
