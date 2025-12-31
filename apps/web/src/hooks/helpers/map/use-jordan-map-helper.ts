/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { getMapColors } from "@/constants/map";
import { MapProps } from "@/types";
import { mapLoader } from "@/utils";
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
  zoom = 6.0,
  maxBounds = [
    [31.5, 26.5],
    [43.5, 36.5],
  ],
  fillColor = "#AF999530",
  fillOpacity = 0.8,
  showNavigation = false,
  animateBorders = true,
  enableHover = true,
  enablePopups = true,
  onGovernorateClick,
}: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapInitialized = useRef(false);
  const [mapReady, setMapReady] = useState(false);
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const themeColors = getMapColors({ isDark, fillColor });

  useMapTheme({ mapRef, mapReady, themeColors, mapContainer });

  // Log current center when map is ready
  useEffect(() => {
    if (mapReady && mapRef.current) {
      const currentCenter = mapRef.current.getCenter();
      console.log("Map center (current):", currentCenter);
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
    });

    mapRef.current = map;

    // Listen for center changes
    const handleMoveEnd = () => {
      if (mapRef.current) {
        const currentCenter = mapRef.current.getCenter();
        console.log("Map center changed:", currentCenter);
      }
    };
    map.on("moveend", handleMoveEnd);

    if (showNavigation) {
      map.addControl(new maplibregl.NavigationControl(), "top-right");
    }

    map.on("load", () => {
      // Log initial center
      const currentCenter = map.getCenter();
      console.log("Map center on load:", currentCenter);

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
        onGovernorateClick,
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
        console.log("Memory after cleanup:", {
          used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
          total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
        });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    mapReady,
    mapContainer,
    theme: themeColors,
  };
}
