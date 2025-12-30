export type AvailablePlacementObject = {
  id: string;
  name_en: string;
  name_ar: string;
  current_count: number;
  available: boolean;
  max_allowed: number;
};

export type AvailablePlacement = {
  main: AvailablePlacementObject[];
  governorates: AvailablePlacementObject[];
  topics: AvailablePlacementObject[];
  sections: AvailablePlacementObject[];
};
