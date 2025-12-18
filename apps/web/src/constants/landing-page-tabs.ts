import { TabKey } from "@/types";
import { cn } from "@workspace/ui";

export const tabsKeys: TabKey[] = [
  "main",
  "modeling",
  "platforms",
  "maps",
  "statisticalServices",
];

export const tabsMapping: Record<TabKey, string> = {
  main: cn("bg-green-1"),
  modeling: cn("bg-gray-1"),
  platforms: cn("bg-gray-7"),
  maps: cn("bg-gray-2"),
  statisticalServices: cn("bg-gray-3"),
};
