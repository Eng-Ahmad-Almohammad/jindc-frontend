import { CityCode } from "@workspace/types";
import { cleanProperties } from "@/utils";
import { MapGeoJSONFeature, MapMouseEvent } from "maplibre-gl";
import { RefObject } from "react";

export async function govOnClick({
  e,
  onSegmentClick,
  selectedSegmentId,
  mapRef,
}: {
  e: MapMouseEvent & {
    features?: MapGeoJSONFeature[];
  };
  selectedSegmentId?: string;
  onSegmentClick?: (isoCode: CityCode) => void;
  mapRef: RefObject<maplibregl.Map | null>;
}) {
  if (e.features && e.features.length > 0) {
    const feature = e.features[0];
    const isoCode = feature?.properties?.shapeISO;

    if (isoCode) {
      // Extract governorate code from district code (e.g., "JO-AM-001" -> "JO-AM")
      const parts = isoCode.split("-");
      const govCode = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : isoCode;

      if (onSegmentClick) {
        onSegmentClick(govCode);
      }
    }

    // Highlight selected governorate if selectedGovernorateId is passed
    if (selectedSegmentId && mapRef.current) {
      const polygon = e.features[0];
      if (!polygon) return;

      // Update fill layer
      const selectedFillSource = mapRef.current.getSource(
        "selected-governorate",
      ) as maplibregl.GeoJSONSource;

      if (selectedFillSource && "setData" in selectedFillSource) {
        selectedFillSource.setData({
          type: "FeatureCollection",
          features: [
            {
              type: "Feature" as const,
              geometry: polygon.geometry,
              properties: cleanProperties(polygon.properties),
            },
          ],
        });
      }
    }
  }
}

export function mapOnClearSelectedGovernorate({
  mapRef,
}: {
  mapRef: RefObject<maplibregl.Map | null>;
}) {
  if (mapRef.current) {
    mapRef.current.getCanvas().style.cursor = "";

    const selectedFillSource = mapRef.current.getSource(
      "selected-governorate",
    ) as maplibregl.GeoJSONSource;

    if (selectedFillSource && "setData" in selectedFillSource) {
      selectedFillSource.setData({
        type: "FeatureCollection",
        features: [],
      });
    }
  }
}
