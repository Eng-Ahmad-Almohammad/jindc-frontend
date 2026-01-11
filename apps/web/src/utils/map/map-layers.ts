import { MapIdentifiers } from "@/constants";
import { MapColors } from "@/types";
import { LayerSpecification } from "maplibre-gl";

export const getWorldMaskLayer = ({
  themeColors,
}: {
  themeColors: MapColors;
}): LayerSpecification => ({
  id: MapIdentifiers.WORLD_MASK,
  type: "fill",
  source: MapIdentifiers.WORLD_MASK,
  paint: {
    "fill-color": themeColors.background,
    "fill-opacity": 0.7,
  },
});

export const getJordanFillLayer = ({
  fillColorToUse,
  fillOpacity,
}: {
  fillColorToUse: string;
  fillOpacity?: number;
}): LayerSpecification => ({
  id: MapIdentifiers.JORDAN_FILL,
  type: "fill",
  source: MapIdentifiers.JORDAN_FILL,
  paint: {
    "fill-color": fillColorToUse,
    "fill-opacity": fillOpacity,
  },
});

export const getDistrictBorderLayer = ({
  themeColors,
}: {
  themeColors: MapColors;
}): LayerSpecification => ({
  id: MapIdentifiers.DISTRICT_OUTLINES,
  type: "line",
  source: MapIdentifiers.DISTRICT_OUTLINES,
  paint: {
    "line-color": themeColors.borderColor,
    "line-width": 0.2, // Thin lines for districts
    "line-opacity": 0.4,
  },
});

export const getGovernorateBorderLayer = ({
  themeColors,
}: {
  themeColors: MapColors;
}): LayerSpecification => ({
  id: MapIdentifiers.GOVERNORATE_OUTLINES,
  type: "line",
  source: MapIdentifiers.GOVERNORATE_OUTLINES,
  paint: {
    "line-color": themeColors.borderColor,
    "line-width": 1.2, // Thick lines for governorate borders
    "line-opacity": 1,
  },
});

export const getHoverGovernorateLayer = ({
  themeColors,
}: {
  themeColors: MapColors;
}): LayerSpecification => ({
  id: MapIdentifiers.HOVER_GOVERNORATE,
  type: "fill",
  source: MapIdentifiers.HOVER_GOVERNORATE,
  paint: {
    "fill-color": themeColors.hoverFill,
    "fill-opacity": 0.3,
    "fill-outline-color": themeColors.hoverFill,
  },
});
