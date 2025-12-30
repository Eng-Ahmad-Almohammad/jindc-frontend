/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { JordanMapProps } from "@/types";
import maplibregl from "maplibre-gl";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

// Helper function to simplify coordinates (reduce precision to save memory)
const simplifyCoordinates = (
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
const simplifyGeometry = (geometry: any, precision: number = 5): any => {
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
const cleanProperties = (properties: any): Record<string, any> => {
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

const fetchGeoJsonData = async (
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

export function useJordanMapHelper({
  geoJsonPaths = [
    "/data/JO-AJ.json",
    "/data/JO-AM.json",
    "/data/JO-AQ.json",
    "/data/JO-AT.json",
    "/data/JO-AZ.json",
    "/data/JO-BA.json",
    "/data/JO-IR.json",
    "/data/JO-JA.json",
    "/data/JO-KA.json",
    "/data/JO-MA.json",
    "/data/JO-MD.json",
    "/data/JO-MN.json",
  ],
  mapStylePath = "/map/carto/style-light.json",
  center = [37.0, 31.3],
  zoom = 6.4,
  maxBounds = [
    [31.5, 26.5],
    [43.5, 36.5],
  ],
  fillColor = "#AF999530",
  fillOpacity = 0.8,
  showNavigation = false,
  animateBorders = true,
  enableHover = true,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  enablePopups: _enablePopups = true,
  onGovernorateClick,
}: JordanMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapInitialized = useRef(false);
  const [mapReady, setMapReady] = useState(false);
  const { theme } = useTheme();

  const isDark = theme === "dark";

  // Theme colors
  const colors = {
    background: isDark ? "#262b2a" : "#ffffff", // Dark gray vs light gray
    jordanFill: isDark ? "#0077B60D" : fillColor, // Lighter blue for dark mode
    borderColor: isDark ? "#00bfff" : "#236962", // Dark gray vs black
    textColor: isDark ? "#F9FAFB" : "#1f2937", // Light vs dark text
    textHalo: isDark ? "#1F2937" : "#ffffff", // Dark vs light halo
    hoverFill: isDark ? "#DBEAFE" : "#DBEAFE", // Darker blue vs light blue
  };

  useEffect(() => {
    // Prevent double initialization in development strict mode
    if (mapInitialized.current) return;
    if (!mapContainer.current) return;

    mapInitialized.current = true;
    const container = mapContainer.current;

    // Enable RTL text support for Arabic (loads from CDN)
    if (maplibregl.getRTLTextPluginStatus() === "unavailable") {
      maplibregl.setRTLTextPlugin(
        "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.2.3/mapbox-gl-rtl-text.min.js",
        true, // lazy load
      );
    }

    const map = new maplibregl.Map({
      container: container,
      style: mapStylePath,
      center: center,
      zoom: zoom,
      maxBounds: maxBounds,
      // Disable all zoom interactions
      scrollZoom: false,
      boxZoom: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      touchPitch: false,
      dragRotate: false,
    });

    mapRef.current = map;

    if (showNavigation) {
      map.addControl(new maplibregl.NavigationControl(), "top-right");
    }

    map.on("load", async () => {
      if (!mapRef.current) return;

      // Fetch district data (12 files) for districts and fill
      // Simplify geometries to reduce memory usage on small devices
      const districtData = await fetchGeoJsonData(geoJsonPaths, true);

      // Fetch governorate data (single file) for outer borders
      const governorateResponse = await fetch("/data/governorates.json");
      const governorateData = await governorateResponse.json();

      // Simplify governorate data as well
      if (governorateData.features) {
        governorateData.features = governorateData.features.map(
          (feature: any) => ({
            type: "Feature" as const,
            geometry: simplifyGeometry(feature.geometry, 5),
            properties: cleanProperties(feature.properties),
          }),
        );
      }

      // ---- Create world mask to hide everything except Jordan ----
      // Use governorate data for mask (cleaner outer boundary)
      const maskFeatures = (governorateData.features || []).map(
        (feature: any) => {
          return {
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
                ...feature.geometry.coordinates,
              ],
            },
          };
        },
      );

      // Add white mask layer to hide everything except Jordan
      mapRef.current.addSource("world-mask", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: maskFeatures,
        },
      });

      mapRef.current.addLayer({
        id: "world-mask-layer",
        type: "fill",
        source: "world-mask",
        paint: {
          "fill-color": colors.background,
          "fill-opacity": 0.7,
        },
      });

      // Wait for the layer to be rendered before showing the map
      // This prevents flash of base map while large GeoJSON is loading
      mapRef.current.once("idle", () => {
        // Map is ready - show it with fade-in effect
        setMapReady(true);
      });

      // ---- Plain fill ----
      // Use district data for fill (shows all districts)
      mapRef.current.addSource("jordan", {
        type: "geojson",
        data: governorateData,
      });

      // Main Jordan fill layer
      mapRef.current.addLayer({
        id: "jordan-fill",
        type: "fill",
        source: "jordan",
        paint: {
          "fill-color": colors.jordanFill,
          "fill-opacity": fillOpacity,
        },
      });

      // Governorate labels removed - no labels displayed

      // ---- Border lines ----
      if (animateBorders) {
        // 1. District borders (thin lines) - from the 12 district files
        const districtBorderFeatures = districtData.features.map(
          (polygon: any) => {
            return {
              type: "Feature" as const,
              geometry: {
                type: "LineString" as const,
                coordinates: polygon.geometry.coordinates[0],
              },
              properties: polygon.properties || {},
            };
          },
        );

        mapRef.current.addSource("district-outlines", {
          type: "geojson",
          data: {
            type: "FeatureCollection" as const,
            features: districtBorderFeatures,
          },
        });

        if (!mapRef.current) return;

        // Add district borders layer (thin) - draw first (bottom layer)
        mapRef.current.addLayer({
          id: "district-outlines",
          type: "line",
          source: "district-outlines",
          paint: {
            "line-color": colors.borderColor,
            "line-width": 0.2, // Thin lines for districts
            "line-opacity": 0.4,
          },
        });

        // 2. Governorate outer borders (thick lines) - from governorates.json
        const governorateBorderFeatures = (governorateData.features || []).map(
          (polygon: any) => {
            return {
              type: "Feature" as const,
              geometry: {
                type: "LineString" as const,
                coordinates: polygon.geometry.coordinates[0],
              },
              properties: polygon.properties || {},
            };
          },
        );

        // Create governorate outline source
        mapRef.current.addSource("governorate-outlines", {
          type: "geojson",
          data: {
            type: "FeatureCollection" as const,
            features: governorateBorderFeatures,
          },
        });

        if (!mapRef.current) return;

        // Add governorate borders layer (thick) - draw on top of district borders
        // This creates a visual hierarchy: thin district borders, thick governorate borders on top
        mapRef.current.addLayer({
          id: "governorate-outlines",
          type: "line",
          source: "governorate-outlines",
          paint: {
            "line-color": colors.borderColor,
            "line-width": 1.2, // Thick lines for governorate borders
            "line-opacity": 1,
          },
        });
      }

      // ---- Hover effect ----
      if (enableHover) {
        if (!mapRef.current) return;

        mapRef.current.addSource("hover-governorate", {
          type: "geojson",
          data: { type: "FeatureCollection", features: [] },
        });

        if (!mapRef.current) return;

        mapRef.current.addLayer({
          id: "hover-governorate-layer",
          type: "fill",
          source: "hover-governorate",
          paint: {
            "fill-color": colors.hoverFill,
            "fill-opacity": 0.3,
            "fill-outline-color": colors.hoverFill,
          },
        });

        if (!mapRef.current) return;

        mapRef.current.on("mousemove", "jordan-fill", (e) => {
          if (e.features && e.features.length > 0 && mapRef.current) {
            const polygon = e.features[0];
            if (!polygon) return;

            // Create a clean, serializable copy of the feature
            const cleanFeature = {
              type: "Feature" as const,
              geometry: polygon.geometry,
              properties: cleanProperties(polygon.properties),
            };

            // Update fill layer
            const hoverFillSource = mapRef.current.getSource(
              "hover-governorate",
            ) as maplibregl.GeoJSONSource;
            if (hoverFillSource && "setData" in hoverFillSource) {
              hoverFillSource.setData({
                type: "FeatureCollection",
                features: [cleanFeature],
              });
            }
          }
        });

        if (!mapRef.current) return;

        mapRef.current.on("mouseleave", "jordan-fill", () => {
          if (mapRef.current) {
            const hoverFillSource = mapRef.current.getSource(
              "hover-governorate",
            ) as maplibregl.GeoJSONSource;

            if (hoverFillSource && "setData" in hoverFillSource) {
              hoverFillSource.setData({
                type: "FeatureCollection",
                features: [],
              });
            }
          }
        });
      }

      // ---- Click handler to return ISO code ----
      if (onGovernorateClick) {
        if (!mapRef.current) return;

        mapRef.current.on("click", "jordan-fill", (e) => {
          if (e.features && e.features.length > 0) {
            const feature = e.features[0];
            const isoCode = feature?.properties?.shapeISO;

            if (isoCode && onGovernorateClick) {
              // Extract governorate code from district code (e.g., "JO-AM-001" -> "JO-AM")
              const parts = isoCode.split("-");
              const govCode =
                parts.length >= 2 ? `${parts[0]}-${parts[1]}` : isoCode;
              onGovernorateClick(govCode);
            }
          }
        });

        // Change cursor to pointer on hover
        mapRef.current.on("mouseenter", "jordan-fill", () => {
          if (mapRef.current) {
            mapRef.current.getCanvas().style.cursor = "pointer";
          }
        });

        mapRef.current.on("mouseleave", "jordan-fill", () => {
          if (mapRef.current) {
            mapRef.current.getCanvas().style.cursor = "";
          }
        });
      }
    });

    return () => {
      if (mapRef.current) {
        // Clean up map to free memory
        mapRef.current.remove();
        mapRef.current = null;
      }
      mapInitialized.current = false;
      setMapReady(false);

      // Force garbage collection hint (if available)
      if (typeof window !== "undefined" && (window as any).gc) {
        (window as any).gc();
      }

      // Log memory after cleanup
      if (
        typeof performance !== "undefined" &&
        (performance as any).memory &&
        (performance as any).memory.usedJSHeapSize
      ) {
        const memory = (performance as any).memory;
        console.log("Memory after cleanup:", {
          used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
          total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
        });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update map
  // theme when isDark changes
  useEffect(() => {
    if (!mapRef.current || !mapReady) return;

    const map = mapRef.current;
    const currentTheme = {
      background: isDark ? "#262b2a" : "#ffffff",
      jordanFill: isDark ? "#0077B60D" : fillColor,
      borderColor: isDark ? "#00bfff" : "#236962",
      textColor: isDark ? "#F9FAFB" : "#1f2937",
      textHalo: isDark ? "#1F2937" : "#ffffff",
      hoverFill: isDark ? "#DBEAFE" : "#7F8A89",
    };

    // Update world mask layer
    if (map.getLayer("world-mask-layer")) {
      map.setPaintProperty(
        "world-mask-layer",
        "fill-color",

        currentTheme.background,
      );
    }

    // Update Jordan fill layer
    if (map.getLayer("jordan-fill")) {
      map.setPaintProperty(
        "jordan-fill",
        "fill-color",

        currentTheme.jordanFill,
      );
    }

    // Update district border layer
    if (map.getLayer("district-outlines")) {
      map.setPaintProperty(
        "district-outlines",
        "line-color",
        currentTheme.borderColor,
      );
    }

    // Update governorate border layer
    if (map.getLayer("governorate-outlines")) {
      map.setPaintProperty(
        "governorate-outlines",
        "line-color",
        currentTheme.borderColor,
      );
    }

    // Text labels removed - no update needed

    // Update hover layer
    if (map.getLayer("hover-governorate-layer")) {
      map.setPaintProperty(
        "hover-governorate-layer",
        "fill-color",

        currentTheme.hoverFill,
      );
      map.setPaintProperty(
        "hover-governorate-layer",
        "fill-outline-color",

        currentTheme.hoverFill,
      );
    }

    // Update container background
    if (mapContainer.current) {
      mapContainer.current.style.backgroundColor = currentTheme.background;
    }
  }, [isDark, mapReady, fillColor]);

  return {
    mapReady,
    mapContainer,
    theme: colors,
  };
}
