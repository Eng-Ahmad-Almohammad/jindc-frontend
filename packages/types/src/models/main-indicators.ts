export type MainIndicator = {
  id: string;
  name_en: string;
  name_ar: string;
  currentValue: number;
  previousValue: number;
  changePercentage: number;
  iconColor: "green" | "gray" | "red";
  iconType: "money" | "graph";
};
