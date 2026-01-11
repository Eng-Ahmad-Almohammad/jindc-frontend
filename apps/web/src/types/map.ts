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

export interface MapProps {
  geoJsonPaths?: string[];
  geoJsonBorderedPaths?: string[];
  geoJsonFillColor?: string;
  mapStylePath?: string;
  center?: [number, number];
  zoom?: number;
  maxBounds?: [[number, number], [number, number]];
  fillColor?: string;
  fillOpacity?: number;
  showNavigation?: boolean;
  animateBorders?: boolean;
  enableHover?: boolean;
  enablePopups?: boolean;
  onGovernorateClick?: (isoCode: CityCode) => void;
  selectedGovernorateId?: CityCode | null;
  lang?: "ar" | "en";
  className?: string;
}

export interface MapColors {
  background: string;
  jordanFill: string;
  borderColor: string;
  textColor: string;
  textHalo: string;
  hoverFill: string;
  selectedFill: string;
}
