import { SourceSpecification } from "maplibre-gl";

// ---- Create world mask to hide everything except Jordan ----
// Use governorate data for mask (cleaner outer boundary)
// Add white mask layer to hide everything except Jordan
export function getWhiteMaskSource({
  features = [],
}: {
  features?: GeoJSON.Feature[];
}): SourceSpecification {
  const maskFeatures = features?.map((feature) => ({
    type: "Feature" as const,
    properties: feature.properties || {},
    geometry: {
      type: "Polygon" as const,
      coordinates: [
        // Outer ring (world bounds)
        [
          [-180, -90],
          [180, -90],
          [180, 90],
          [-180, 90],
          [-180, -90],
        ],
        // Inner ring (Jordan - this creates a hole)
        ...(feature.geometry as GeoJSON.Polygon).coordinates,
      ],
    },
  }));

  return {
    type: "geojson",
    data: {
      type: "FeatureCollection",
      features: maskFeatures,
    },
  };
}
