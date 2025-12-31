/* eslint-disable @typescript-eslint/no-explicit-any */
// Helper function to simplify coordinates (reduce precision to save memory)
export const simplifyCoordinates = (
  coordinates: number[][],
  precision: number = 5,
): number[][] => {
  return coordinates.map((coord) => {
    if (!coord || coord.length < 2) return coord;
    return [
      Math.round(coord[0]! * Math.pow(10, precision)) / Math.pow(10, precision),
      Math.round(coord[1]! * Math.pow(10, precision)) / Math.pow(10, precision),
    ];
  });
};

// Helper function to simplify geometry
export const simplifyGeometry = (geometry: any, precision: number = 5): any => {
  if (geometry.type === "Polygon") {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map((ring: number[][]) =>
        simplifyCoordinates(ring, precision),
      ),
    };
  }
  return geometry;
};

// Helper function to clean properties (remove non-serializable data)
export const cleanProperties = (properties: any): Record<string, any> => {
  const clean: Record<string, any> = {};
  if (!properties) return clean;

  Object.keys(properties).forEach((key) => {
    const value = properties[key];
    // Only keep primitive values (string, number, boolean, null, undefined)
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null ||
      value === undefined
    ) {
      clean[key] = value;
    }
  });

  return clean;
};

export const fetchGeoJsonData = async (
  geoJsonPaths: string[],
  simplify: boolean = true,
) => {
  const allFeatures: any[] = [];

  // Log memory before loading
  if (
    typeof performance !== "undefined" &&
    (performance as any).memory &&
    (performance as any).memory.usedJSHeapSize
  ) {
    const memory = (performance as any).memory;
    console.log("Memory before loading:", {
      used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
      total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
      limit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB`,
    });
  }

  await Promise.all(
    (geoJsonPaths || [])?.map(async (path) => {
      const response = await fetch(path);
      const geojson = await response.json();

      if (geojson && geojson.features && Array.isArray(geojson.features)) {
        // Simplify geometries to reduce memory usage
        const simplifiedFeatures = geojson.features.map((feature: any) => {
          return {
            type: "Feature" as const,
            geometry: simplify
              ? simplifyGeometry(feature.geometry, 5)
              : feature.geometry,
            properties: cleanProperties(feature.properties),
          };
        });
        allFeatures.push(...simplifiedFeatures);
      }
    }),
  );

  // Log memory after loading
  if (
    typeof performance !== "undefined" &&
    (performance as any).memory &&
    (performance as any).memory.usedJSHeapSize
  ) {
    const memory = (performance as any).memory;
    console.log("Memory after loading:", {
      used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
      total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
      limit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB`,
      features: allFeatures.length,
    });
  }

  // Return a proper FeatureCollection with all merged features
  return {
    type: "FeatureCollection" as const,
    features: allFeatures,
  };
};

