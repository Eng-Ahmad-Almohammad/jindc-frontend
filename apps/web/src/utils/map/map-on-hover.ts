/* eslint-disable @typescript-eslint/no-explicit-any */
import { cleanProperties } from "@/utils";
import { GOVERNORATE, GOVERNORATE_MAIN_WARD } from "@workspace/constants";
import { CityCode, WardCode } from "@workspace/types";
import { RefObject } from "react";

// Get or create tooltip element
function getTooltipElement(): HTMLDivElement {
  let tooltip = document.getElementById(
    "map-governorate-tooltip",
  ) as HTMLDivElement;
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "map-governorate-tooltip";
    tooltip.style.position = "fixed";
    tooltip.style.pointerEvents = "none";
    tooltip.style.zIndex = "1000";
    tooltip.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    tooltip.style.color = "white";
    tooltip.style.padding = "6px 12px";
    tooltip.style.borderRadius = "4px";
    tooltip.style.fontSize = "14px";
    tooltip.style.fontWeight = "500";
    tooltip.style.whiteSpace = "nowrap";
    tooltip.style.display = "none";
    tooltip.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

export function mapOnMouseEnter({
  e,
  mapRef,
  lang = "en",
}: {
  e: any;
  mapRef: RefObject<maplibregl.Map | null>;
  lang?: "ar" | "en";
}) {
  if (mapRef.current) {
    mapRef.current.getCanvas().style.cursor = "pointer";

    if (e.features && e.features.length > 0) {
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

      // Show tooltip with governorate name
      const shapeISO = polygon.properties?.shapeISO;

      if (shapeISO) {
        // Extract governorate code from district code (e.g., "JO-AM-001" -> "JO-AM")
        const isWard = shapeISO.split("-").length > 2;

        const governorate = isWard
          ? GOVERNORATE_MAIN_WARD[shapeISO as WardCode]
          : GOVERNORATE[shapeISO as CityCode];
        if (governorate) {
          const tooltip = getTooltipElement();
          tooltip.textContent = governorate[lang];
          tooltip.style.display = "block";

          // Position tooltip near cursor
          // e.point is relative to map container, so we need to add container's offset
          const mapContainer = mapRef.current.getContainer();
          const containerRect = mapContainer.getBoundingClientRect();
          const point = e.point;

          tooltip.style.left = `${containerRect.left + point.x + 10}px`;
          tooltip.style.top = `${containerRect.top + point.y + 10}px`;
        }
      }
    }
  }
}

export function mapOnMouseLeave({
  mapRef,
}: {
  mapRef: RefObject<maplibregl.Map | null>;
}) {
  if (mapRef.current) {
    mapRef.current.getCanvas().style.cursor = "";

    const hoverFillSource = mapRef.current.getSource(
      "hover-governorate",
    ) as maplibregl.GeoJSONSource;

    if (hoverFillSource && "setData" in hoverFillSource) {
      hoverFillSource.setData({
        type: "FeatureCollection",
        features: [],
      });
    }

    // Hide tooltip
    const tooltip = document.getElementById(
      "map-governorate-tooltip",
    ) as HTMLDivElement;
    if (tooltip) {
      tooltip.style.display = "none";
    }
  }
}
