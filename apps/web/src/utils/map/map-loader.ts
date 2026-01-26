/* eslint-disable @typescript-eslint/no-explicit-any */
import { MapColors, MapProps } from "@/types";
import {
  fetchGeoJsonData,
  getGovBordersSource,
  getJordanShadowSource,
  getWhiteMaskSource,
  govOnClick,
  mapOnMouseEnter,
  mapOnMouseLeave,
} from "@/utils";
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
  lang = "ar",
  selectedSegmentId,
  onSegmentClick,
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

    mapRef.current.addSource(
      "world-mask",
      getWhiteMaskSource({ features: governorateData?.features ?? [] }),
    );

    // ---- Plain fill ----
    // Use district data for fill if geoJsonFillColor if provided, otherwise use governorate data
    mapRef.current.addSource("jordan", {
      type: "geojson",
      data:
        geoJsonFillColor && geoJsonPaths.length > 0
          ? districtData
          : governorateData,
    });

    mapRef.current.addSource(
      "governorate-outlines",
      getGovBordersSource({ features: governorateData?.features ?? [] }),
    );

    // Add shadow source using unified Jordan boundary
    mapRef.current.addSource(
      "jordan-shadow",
      getJordanShadowSource({ features: governorateData?.features ?? [] }),
    );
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

  // ---- Shadow layers for backdrop blur effect ----
  // Multiple layers with decreasing opacity create a smooth shadow gradient
  // Shadow is applied to the unified Jordan shape to avoid stacking on internal borders
  const fillTranslate: [number, number] = [0.4, 0.3];

  const shadowLayers: {
    id: string;
    blur: number;
    opacity: number;
    fillTranslate: [number, number];
  }[] = [
    {
      id: "jordan-shadow-7",
      blur: 14,
      opacity: 0.05,
      fillTranslate,
    },
    {
      id: "jordan-shadow-6",
      blur: 8,
      opacity: 0.08,
      fillTranslate,
    },
    {
      id: "jordan-shadow-5",
      blur: 4,
      opacity: 0.12,
      fillTranslate,
    },
    {
      id: "jordan-shadow-4",
      blur: 20,
      opacity: 0.03,
      fillTranslate,
    },
    {
      id: "jordan-shadow-3",
      blur: 14,
      opacity: 0.05,
      fillTranslate,
    },
    {
      id: "jordan-shadow-2",
      blur: 8,
      opacity: 0.08,
      fillTranslate,
    },
    {
      id: "jordan-shadow-1",
      blur: 4,
      opacity: 0.12,
      fillTranslate,
    },
  ];

  shadowLayers.forEach(({ id, blur, opacity, fillTranslate }) => {
    if (!mapRef.current) return;

    mapRef.current.addLayer({
      id,
      type: "fill",
      source: "jordan-shadow",
      paint: {
        "fill-color": themeColors.shadowColor,
        "fill-opacity": opacity,
        "fill-translate": [blur * fillTranslate[0], blur * fillTranslate[1]], // Offset for depth effect
      },
    });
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

    mapRef.current.on("mousemove", "jordan-fill", (e) =>
      mapOnMouseEnter({ e, mapRef, lang }),
    );

    if (!mapRef.current) return;

    mapRef.current.on("mouseenter", "jordan-fill", (e) =>
      mapOnMouseEnter({ e, mapRef, lang }),
    );

    if (!mapRef.current) return;

    mapRef.current.on("mouseleave", "jordan-fill", () =>
      mapOnMouseLeave({ mapRef }),
    );
  }

  // ---- Selected governorate effect ----
  if (!mapRef.current) return;

  mapRef.current.addSource("selected-governorate", {
    type: "geojson",
    data: { type: "FeatureCollection", features: [] },
  });

  if (!mapRef.current) return;

  mapRef.current.addLayer({
    id: "selected-governorate-layer",
    type: "fill",
    source: "selected-governorate",
    paint: {
      "fill-color": themeColors.selectedFill,
      "fill-opacity": 0.3,
      "fill-outline-color": themeColors.selectedFill,
    },
  });

  // ---- Click handler to return ISO code ----
  if (!mapRef.current) return;

  mapRef.current.on("click", "jordan-fill", (e) =>
    govOnClick({
      e,
      onSegmentClick,
      selectedSegmentId,
      mapRef,
    }),
  );

  if (!mapRef.current) return;
}
