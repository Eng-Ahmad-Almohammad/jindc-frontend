import { Topic } from "@workspace/types";

export type AvailablePlacementObject = {
  id: string;
  name_en: string;
  name_ar: string;
  current_count: number;
  available: boolean;
  max_allowed: number;
};

export type AvailableKpiPlacement = {
  main?: AvailablePlacementObject[];
  governorates?: AvailablePlacementObject[];
  topics?: AvailablePlacementObject[];
  sections?: AvailablePlacementObject[];
};

export type AvailableTrendingKpiPlacement = {
  topics: Array<
    Topic & {
      sections: AvailablePlacementObject[];
    }
  >;
};
