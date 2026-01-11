/* eslint-disable @typescript-eslint/no-explicit-any */
import { MapIdentifiers } from "@/constants";
import { cleanProperties } from "@/utils";
import { RefObject } from "react";

export function setBgColorOnMouseMove({
  e,
  mapRef,
}: {
  e: any;
  mapRef: RefObject<maplibregl.Map | null>;
}) {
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
      MapIdentifiers.HOVER_GOVERNORATE,
    ) as maplibregl.GeoJSONSource;

    if (hoverFillSource && "setData" in hoverFillSource) {
      hoverFillSource.setData({
        type: "FeatureCollection",
        features: [cleanFeature],
      });
    }
  }
}

export function setBgColorOnMouseLeave({
  mapRef,
}: {
  mapRef: RefObject<maplibregl.Map | null>;
}) {
  if (mapRef.current) {
    const hoverFillSource = mapRef.current.getSource(
      MapIdentifiers.HOVER_GOVERNORATE,
    ) as maplibregl.GeoJSONSource;

    if (hoverFillSource && "setData" in hoverFillSource) {
      hoverFillSource.setData({
        type: "FeatureCollection",
        features: [],
      });
    }
  }
}
