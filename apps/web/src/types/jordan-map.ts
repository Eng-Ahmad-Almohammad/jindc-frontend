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

export interface JordanMapProps {
  /**
   * Path to the GeoJSON file for Jordan's governorates
   * @default '/data/jo.geojson'
   */
  geoJsonPaths?: string[];
  /**
   * Path to the map style JSON
   * @default '/mapstyles/carto/style.json'
   */
  mapStylePath?: string;
  /**
   * Initial center coordinates [longitude, latitude]
   * @default [36.0, 31.0]
   */
  center?: [number, number];
  /**
   * Initial zoom level
   * @default 6
   */
  zoom?: number;
  /**
   * Map bounds [[west, south], [east, north]]
   * @default [[31.5, 26.5], [43.5, 36.5]]
   */
  maxBounds?: [[number, number], [number, number]];
  /**
   * Fill color for the map
   * @default '#3B82F6'
   */
  fillColor?: string;
  /**
   * Fill opacity
   * @default 0.8
   */
  fillOpacity?: number;
  /**
   * Show navigation controls
   * @default true
   */
  showNavigation?: boolean;
  /**
   * Enable animated borders
   * @default true
   */
  animateBorders?: boolean;
  /**
   * Enable hover effect
   * @default true
   */
  enableHover?: boolean;
  /**
   * Enable click popups
   * @default true
   */
  enablePopups?: boolean;
  /**
   * Callback function when a governorate is clicked
   * @param isoCode - The ISO code of the clicked governorate (e.g., 'JO-AM')
   */
  onGovernorateClick?: (isoCode: string) => void;
  /**
   * Custom class name for the container
   */
  className?: string;
}
