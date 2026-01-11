import { SourceSpecification } from "maplibre-gl";

export const getWorldMaskSource = ({
  maskFeatures,
}: {
  maskFeatures: GeoJSON.Feature[];
}): SourceSpecification => ({
  type: "geojson",
  data: {
    type: "FeatureCollection",
    features: maskFeatures,
  },
});

export const getJordanFillSource = ({
  geoJsonData,
}: {
  geoJsonData: GeoJSON.FeatureCollection;
}): SourceSpecification => ({
  type: "geojson",
  data: geoJsonData,
});

export const getGovernorateBorderSource = ({
  governorateBorderFeatures,
}: {
  governorateBorderFeatures: GeoJSON.Feature[];
}): SourceSpecification => ({
  type: "geojson",
  data: {
    type: "FeatureCollection" as const,
    features: governorateBorderFeatures,
  },
});

export const getDistrictBorderSource = ({
  districtBorderFeatures,
}: {
  districtBorderFeatures: GeoJSON.Feature[];
}): SourceSpecification => ({
  type: "geojson",
  data: {
    type: "FeatureCollection" as const,
    features: districtBorderFeatures,
  },
});

export const getHoverGovernorateSource = (): SourceSpecification => ({
  type: "geojson",
  data: { type: "FeatureCollection", features: [] },
});
