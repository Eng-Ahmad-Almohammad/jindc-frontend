import { Governorate } from "@workspace/types";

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
  main?: AvailablePlacementObject[];
  governorates?: (Governorate & { topics: AvailablePlacementObject[] })[];
  topics?: Array<
    AvailablePlacementObject & {
      sections: AvailablePlacementObject[];
    }
  >;
};
