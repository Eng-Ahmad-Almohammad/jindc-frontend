export type IndicatorChartType = {
  id: string;
  name_en?: string;
  name_ar?: string;
  value?: number;
  source?: string;
  year?: number;
  color?: "green" | "red";
  data?: {
    name: string;
    y: number;
    z: number;
    color: string;
    value: string;
    thickness: number;
  }[];
};
