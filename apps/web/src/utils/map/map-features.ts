export const getMaskFeatures = ({
  features,
}: {
  features: GeoJSON.Feature[];
}): GeoJSON.Feature[] =>
  features.map((feature: GeoJSON.Feature) => ({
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

export const getGovernorateBorderFeatures = ({
  features = [],
}: {
  features: GeoJSON.Feature[];
}): GeoJSON.Feature<GeoJSON.LineString>[] =>
  features.map((polygon: GeoJSON.Feature) => ({
    type: "Feature" as const,
    geometry: {
      type: "LineString" as const,
      coordinates: (polygon.geometry as GeoJSON.Polygon).coordinates[0] || [],
    },
    properties: polygon.properties || {},
  }));

export const getDistrictBorderFeatures = ({
  features = [],
}: {
  features: GeoJSON.Feature[];
}): GeoJSON.Feature<GeoJSON.LineString>[] =>
  features?.map((polygon: GeoJSON.Feature) => {
    return {
      type: "Feature" as const,
      geometry: {
        type: "LineString" as const,
        coordinates: (polygon.geometry as GeoJSON.Polygon).coordinates[0] || [],
      },
      properties: polygon.properties || {},
    };
  });
