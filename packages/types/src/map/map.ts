export type CityCode =
  | "JO-AJ"
  | "JO-AM"
  | "JO-AQ"
  | "JO-AT"
  | "JO-AZ"
  | "JO-BA"
  | "JO-IR"
  | "JO-JA"
  | "JO-KA"
  | "JO-MA"
  | "JO-MD"
  | "JO-MN";

export type WardCode = `${CityCode}-${string}`;

export type GovernorateData = {
  ar: string;
  en: string;
  code: CityCode;
  coords: [number, number]; // [lng, lat]
  zoom: number;
  // Population growth data
  growthRate: number; // D6: معدل النمو (e.g., 0.019)
  populationEndOf2024: number; // D7: عدد السكان نهاية 2024 (e.g., 4,920,081)
  // Governorate statistics
  area: number; // Area in km²
  population: number; // Current population
  density: number; // Population density (people/km²)
  unemploymentRate: number; // Unemployment rate percentage
  water: number; // Water supply share (liters per day)
};
