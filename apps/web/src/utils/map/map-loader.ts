/* eslint-disable @typescript-eslint/no-explicit-any */
import { MapColors, MapProps } from "@/types";
import { cleanProperties, fetchGeoJsonData } from "@/utils";
import { RefObject } from "react";

export async function mapLoader({
  geoJsonPaths = [],
  geoJsonBorderedPaths = [],
  geoJsonFillColor,
  fillOpacity,
  animateBorders,
  themeColors,
  mapRef,
  enableHover,
  onGovernorateClick,
  // selectedGovernorateId,
  // lang = "ar",
  setMapReady,
}: MapProps & {
  mapRef: RefObject<maplibregl.Map | null>;
  themeColors: MapColors;
  setMapReady: (ready: boolean) => void;
}) {
  if (!mapRef.current) return;

  // Fetch district data (12 files) for districts and fill
  // Simplify geometries to reduce memory usage on small devices
  const districtData = await fetchGeoJsonData(geoJsonPaths, true);

  if (geoJsonBorderedPaths.length > 0 && geoJsonBorderedPaths?.[0]) {
    // Fetch governorate data (single file) for outer borders
    const governorateData = await fetchGeoJsonData(geoJsonBorderedPaths, true);

    // ---- Create world mask to hide everything except Jordan ----
    // Use governorate data for mask (cleaner outer boundary)
    const maskFeatures = (governorateData.features || []).map((feature) => ({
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
    }));

    // Add white mask layer to hide everything except Jordan
    mapRef.current.addSource("world-mask", {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: maskFeatures,
      },
    });

    // ---- Plain fill ----
    // Use district data for fill if geoJsonFillColor is provided, otherwise use governorate data
    mapRef.current.addSource("jordan", {
      type: "geojson",
      data:
        geoJsonFillColor && geoJsonPaths.length > 0
          ? districtData
          : governorateData,
    });

    // 2. Governorate outer borders (thick lines) - from governorates.json
    const governorateBorderFeatures = (governorateData.features || []).map(
      (polygon) => {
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
  }

  mapRef.current.addLayer({
    id: "world-mask-layer",
    type: "fill",
    source: "world-mask",
    paint: {
      "fill-color": themeColors.background,
      "fill-opacity": 0.7,
    },
  });

  // Wait for the layer to be rendered before showing the map
  // This prevents flash of base map while large GeoJSON is loading
  mapRef.current.once("idle", () => {
    // Map is ready - show it with fade-in effect
    setMapReady(true);
  });

  // Main Jordan fill layer
  // Use geoJsonFillColor if provided, otherwise use themeColors.jordanFill
  const fillColorToUse = geoJsonFillColor || themeColors.jordanFill;
  mapRef.current.addLayer({
    id: "jordan-fill",
    type: "fill",
    source: "jordan",
    paint: {
      "fill-color": fillColorToUse,
      "fill-opacity": fillOpacity,
    },
  });

  // Governorate labels removed - no labels displayed

  // ---- Border lines ----
  if (animateBorders) {
    // 1. District borders (thin lines) - from the 12 district files
    const districtBorderFeatures = districtData.features.map((polygon: any) => {
      return {
        type: "Feature" as const,
        geometry: {
          type: "LineString" as const,
          coordinates: polygon.geometry.coordinates[0],
        },
        properties: polygon.properties || {},
      };
    });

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
        "line-color": themeColors.borderColor,
        "line-width": 0.2, // Thin lines for districts
        "line-opacity": 0.4,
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
        "line-color": themeColors.borderColor,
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
        "fill-color": themeColors.hoverFill,
        "fill-opacity": 0.3,
        "fill-outline-color": themeColors.hoverFill,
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
  if (!mapRef.current) return;

  mapRef.current.on("click", "jordan-fill", (e) => {
    if (e.features && e.features.length > 0) {
      const feature = e.features[0];
      const isoCode = feature?.properties?.shapeISO;

      if (isoCode) {
        // Extract governorate code from district code (e.g., "JO-AM-001" -> "JO-AM")
        const parts = isoCode.split("-");
        const govCode = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : isoCode;

        if (onGovernorateClick) {
          onGovernorateClick(govCode);
        }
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
