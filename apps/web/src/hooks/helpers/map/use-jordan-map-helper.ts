/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { getMapColors } from "@/constants/map";
import { useMapStore } from "@/stores";
import { MapProps } from "@/types";
import { mapLoader, mapOnClearSelectedGovernorate } from "@/utils";
import { useI18n } from "@workspace/i18n";
import maplibregl from "maplibre-gl";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

import { useMapTheme } from "./use-map-theme";

export function useJordanMapHelper({
  geoJsonPaths = [],
  geoJsonBorderedPaths = [],
  geoJsonFillColor,
  mapStylePath = "/map/carto/style-light.json",
  center = [37.0, 31.3],
  zoom = 6.15,
  maxBounds = [
    [31.5, 26.5],
    [43.5, 36.5],
  ],
  fillColor = "#AF999530",
  fillOpacity = 1,
  showNavigation = false,
  animateBorders = true,
  enableHover = true,
  enablePopups = true,
  onSegmentClick,
  selectedSegmentId,
  overlayImage,
}: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapInitialized = useRef(false);
  const [mapReady, setMapReady] = useState(false);
  const { theme } = useTheme();
  const { lang } = useI18n();
  const { clearSelectedGovernorateTrigger } = useMapStore();

  const isDark = theme === "dark";
  const themeColors = getMapColors({ isDark, fillColor });

  useMapTheme({ mapRef, mapReady, themeColors, mapContainer });

  // Log current center when map is ready
  useEffect(() => {
    if (mapReady && mapRef.current) {
      const currentCenter = mapRef.current.getCenter();
    }
  }, [mapReady]);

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
      container,
      style: mapStylePath,
      center,
      zoom,
      maxBounds,
      scrollZoom: false,
      boxZoom: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      touchPitch: false,
      dragRotate: false,
      dragPan: false,
    });

    mapRef.current = map;

    // Listen for center changes
    const handleMoveEnd = () => {
      if (mapRef.current) {
        const currentCenter = mapRef.current.getCenter();
      }
    };
    map.on("moveend", handleMoveEnd);

    if (showNavigation) {
      map.addControl(new maplibregl.NavigationControl(), "top-right");
    }

    map.on("load", () => {
      // Log initial center
      const currentCenter = map.getCenter();

      mapLoader({
        geoJsonPaths,
        geoJsonBorderedPaths,
        geoJsonFillColor,
        mapStylePath,
        center,
        zoom,
        maxBounds,
        fillColor,
        fillOpacity,
        showNavigation,
        animateBorders,
        enableHover,
        enablePopups,
        mapRef,
        themeColors,
        setMapReady,
        onSegmentClick,
        selectedSegmentId,
        lang,
      });
    });

    return () => {
      if (mapRef.current) {
        // Remove event listeners
        mapRef.current.off("moveend", handleMoveEnd);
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
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    mapOnClearSelectedGovernorate({ mapRef });
  }, [clearSelectedGovernorateTrigger]);

  return {
    mapReady,
    mapContainer,
    theme: themeColors,
    overlayImage,
  };
}
