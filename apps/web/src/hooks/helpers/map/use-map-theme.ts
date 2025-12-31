/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { MapColors } from "@/types";
import { RefObject, useEffect } from "react";

export function useMapTheme({
  mapRef,
  mapReady,
  themeColors,
  mapContainer,
}: {
  mapRef: RefObject<maplibregl.Map | null>;
  mapReady: boolean;
  themeColors: MapColors;
  mapContainer: RefObject<HTMLDivElement | null>;
}) {
  // Update map theme when isDark changes
  useEffect(() => {
    if (!mapRef.current || !mapReady) return;

    const map = mapRef.current;

    // Update world mask layer
    if (map.getLayer("world-mask-layer")) {
      map.setPaintProperty(
        "world-mask-layer",
        "fill-color",

        themeColors.background,
      );
    }

    // Update Jordan fill layer
    if (map.getLayer("jordan-fill")) {
      map.setPaintProperty(
        "jordan-fill",
        "fill-color",

        themeColors.jordanFill,
      );
    }

    // Update district border layer
    if (map.getLayer("district-outlines")) {
      map.setPaintProperty(
        "district-outlines",
        "line-color",
        themeColors.borderColor,
      );
    }

    // Update governorate border layer
    if (map.getLayer("governorate-outlines")) {
      map.setPaintProperty(
        "governorate-outlines",
        "line-color",
        themeColors.borderColor,
      );
    }

    // Text labels removed - no update needed

    // Update hover layer
    if (map.getLayer("hover-governorate-layer")) {
      map.setPaintProperty(
        "hover-governorate-layer",
        "fill-color",

        themeColors.hoverFill,
      );
      map.setPaintProperty(
        "hover-governorate-layer",
        "fill-outline-color",

        themeColors.hoverFill,
      );
    }

    // Update container background
    if (mapContainer.current) {
      mapContainer.current.style.backgroundColor = themeColors.background;
    }
  }, [mapReady, themeColors]);
}
