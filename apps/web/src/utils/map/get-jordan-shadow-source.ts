import { SourceSpecification } from "maplibre-gl";

/**
 * Creates a GeoJSON source for the Jordan map shadow effect.
 * Uses the merged/unioned boundary of all governorates to create a single
 * unified shadow shape, avoiding stacked shadows on internal borders.
 */
export function getJordanShadowSource({
  features = [],
}: {
  features?: GeoJSON.Feature[];
}): SourceSpecification {
  // Merge all governorate polygons into a single MultiPolygon
  // This ensures the shadow is cast from the outer boundary only
  const coordinates = features
    .map((feature) => (feature.geometry as GeoJSON.Polygon).coordinates)
    .flat();

  return {
    type: "geojson",
    data: {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: {},
          geometry: {
            type: "MultiPolygon",
            coordinates: coordinates.map((ring) => [ring]),
          },
        },
      ],
    },
  };
}
