import { SourceSpecification } from "maplibre-gl";

// Create governorate outline source
export function getGovBordersSource({
  features = [],
}: {
  features: GeoJSON.Feature[];
}): SourceSpecification {
  // Governorate outer borders (thick lines)
  const governorateBorderFeatures = (features || []).map((polygon) => {
    return {
      type: "Feature" as const,
      geometry: {
        type: "LineString" as const,
        coordinates: (polygon.geometry as GeoJSON.Polygon).coordinates[0],
      },
      properties: polygon.properties || {},
    };
  });

  return {
    type: "geojson",
    data: {
      type: "FeatureCollection" as const,
      features: governorateBorderFeatures as GeoJSON.Feature[],
    },
  };
}
