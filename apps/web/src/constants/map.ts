import { MapColors } from "@/types";

// Theme colors
export const getMapColors = ({
  isDark,
}: {
  isDark: boolean;
  fillColor: string;
}): MapColors => ({
  background: isDark ? "#262b2a" : "#ffffff", // Dark gray vs light gray
  jordanFill: isDark ? "#EAD0CC52" : "#b5b5b5", // Lighter blue for dark mode
  borderColor: isDark ? "#C1E8E4" : "#236962", // Dark gray vs black
  shadowColor: isDark ? "#fff" : "#000", // Shadow color for glow effect
  textColor: isDark ? "#F9FAFB" : "#1f2937", // Light vs dark text
  textHalo: isDark ? "#1F2937" : "#ffffff", // Dark vs light halo
  hoverFill: isDark ? "#DBEAFE" : "#5e5e5e", // Darker blue vs light blue
  selectedFill: isDark ? "#DBEAFE" : "#434343", // Darker blue vs light blue
});
