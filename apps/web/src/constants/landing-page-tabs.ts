import { TabKey } from "@/types";
import { cn } from "@workspace/ui";

export const tabsMapping: Record<TabKey, string> = {
  main: cn("bg-gray-14"),
  modeling: cn("bg-gray-1"),
  platforms: cn("bg-gray-7"),
  selectiveIndicators: cn("bg-gray-2"),
  // statisticalServices: cn("bg-gray-2"),
  ministryPlanningIndicators: cn("bg-gray-3"),
};
