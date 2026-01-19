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

export interface MapOverlayImage {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
}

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
  onSegmentClick?: (isoCode: CityCode) => void;
  selectedSegmentId?: string;
  lang?: "ar" | "en";
  className?: string;
  overlayImage?: MapOverlayImage;
}

export interface MapColors {
  background: string;
  jordanFill: string;
  borderColor: string;
  shadowColor: string;
  textColor: string;
  textHalo: string;
  hoverFill: string;
  selectedFill: string;
}
