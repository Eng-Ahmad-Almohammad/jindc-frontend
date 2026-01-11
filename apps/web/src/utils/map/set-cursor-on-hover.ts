import { RefObject } from "react";

export function setCursorOnMouseEnter({
  mapRef,
}: {
  mapRef: RefObject<maplibregl.Map | null>;
}) {
  if (mapRef.current) {
    mapRef.current.getCanvas().style.cursor = "pointer";
  }
}

export function setCursorOnMouseLeave({
  mapRef,
}: {
  mapRef: RefObject<maplibregl.Map | null>;
}) {
  if (mapRef.current) {
    mapRef.current.getCanvas().style.cursor = "";
  }
}
