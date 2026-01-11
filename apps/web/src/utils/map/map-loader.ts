/* eslint-disable @typescript-eslint/no-explicit-any */
import { MapIdentifiers } from "@/constants";
import { MapColors, MapProps } from "@/types";
import {
  fetchGeoJsonData,
  getDistrictBorderFeatures,
  getDistrictBorderLayer,
  getDistrictBorderSource,
  getGovernorateBorderFeatures,
  getGovernorateBorderLayer,
  getGovernorateBorderSource,
  getHoverGovernorateLayer,
  getHoverGovernorateSource,
  getJordanFillLayer,
  getJordanFillSource,
  getMaskFeatures,
  getWorldMaskLayer,
  getWorldMaskSource,
  govOnClick,
  setCursorOnMouseEnter,
  setCursorOnMouseLeave,
} from "@/utils";
import { RefObject } from "react";

import {
  setBgColorOnMouseLeave,
  setBgColorOnMouseMove,
} from "./set-bg-color-on-hover";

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

  let governorateData: any = null;

  if (geoJsonBorderedPaths.length > 0 && geoJsonBorderedPaths?.[0]) {
    // Fetch governorate data (single file) for outer borders
    governorateData = await fetchGeoJsonData(geoJsonBorderedPaths, true);

    // ---- Create world mask to hide everything except Jordan ----
    // Use governorate data for mask (cleaner outer boundary)
    const maskFeatures = getMaskFeatures({
      features: governorateData.features || [],
    });

    // Add white mask layer to hide everything except Jordan
    mapRef.current.addSource(
      MapIdentifiers.WORLD_MASK,
      getWorldMaskSource({ maskFeatures }),
    );

    // ---- Plain fill ----
    // Use district data for fill if geoJsonFillColor is provided, otherwise use governorate data
    mapRef.current.addSource(
      MapIdentifiers.JORDAN_FILL,
      getJordanFillSource({
        geoJsonData:
          geoJsonFillColor && geoJsonPaths.length > 0
            ? districtData
            : governorateData,
      }),
    );

    // 2. Governorate outer borders (thick lines) - from governorates.json
    const governorateBorderFeatures = getGovernorateBorderFeatures({
      features: governorateData?.features || [],
    });

    // Create governorate outline source
    mapRef.current.addSource(
      MapIdentifiers.GOVERNORATE_OUTLINES,
      getGovernorateBorderSource({ governorateBorderFeatures }),
    );
  }

  mapRef.current.addLayer(getWorldMaskLayer({ themeColors }));

  // Wait for the layer to be rendered before showing the map
  // This prevents flash of base map while large GeoJSON is loading
  mapRef.current.once("idle", () => {
    // Map is ready - show it with fade-in effect
    setMapReady(true);
  });

  // Main Jordan fill layer
  // Use geoJsonFillColor if provided, otherwise use themeColors.jordanFill
  const fillColorToUse = geoJsonFillColor || themeColors.jordanFill;

  mapRef.current.addLayer(getJordanFillLayer({ fillColorToUse, fillOpacity }));

  // Governorate labels removed - no labels displayed

  // ---- Border lines ----
  if (animateBorders) {
    // 1. District borders (thin lines) - from the 12 district files
    const districtBorderFeatures = getDistrictBorderFeatures({
      features: districtData?.features || [],
    });

    mapRef.current.addSource(
      MapIdentifiers.DISTRICT_OUTLINES,
      getDistrictBorderSource({ districtBorderFeatures }),
    );

    if (!mapRef.current) return;

    // Add district borders layer (thin) - draw first (bottom layer)
    mapRef.current.addLayer(getDistrictBorderLayer({ themeColors }));

    if (!mapRef.current) return;

    // Add governorate borders layer (thick) - draw on top of district borders
    // This creates a visual hierarchy: thin district borders, thick governorate borders on top
    mapRef.current.addLayer(getGovernorateBorderLayer({ themeColors }));
  }

  // ---- Hover effect ----
  if (enableHover) {
    if (!mapRef.current) return;

    mapRef.current.addSource(
      MapIdentifiers.HOVER_GOVERNORATE,
      getHoverGovernorateSource(),
    );

    if (!mapRef.current) return;

    mapRef.current.addLayer(getHoverGovernorateLayer({ themeColors }));

    if (!mapRef.current) return;

    mapRef.current.on("mousemove", MapIdentifiers.JORDAN_FILL, (e) =>
      setBgColorOnMouseMove({ e, mapRef }),
    );

    if (!mapRef.current) return;

    mapRef.current.on("mouseleave", MapIdentifiers.JORDAN_FILL, () =>
      setBgColorOnMouseLeave({ mapRef }),
    );
  }

  // ---- Click handler to return ISO code ----
  if (!mapRef.current) return;

  mapRef.current.on("click", MapIdentifiers.JORDAN_FILL, (e) =>
    govOnClick({ e, onGovernorateClick }),
  );

  // Change cursor to pointer on hover
  mapRef.current.on("mouseenter", MapIdentifiers.JORDAN_FILL, () =>
    setCursorOnMouseEnter({ mapRef }),
  );

  mapRef.current.on("mouseleave", MapIdentifiers.JORDAN_FILL, () =>
    setCursorOnMouseLeave({ mapRef }),
  );
}
