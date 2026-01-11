/* eslint-disable @typescript-eslint/no-explicit-any */
export async function govOnClick(
  e: any,
  onGovernorateClick?: (isoCode: string) => void,
) {
  console.log("features >>> ", e.features);

  if (e.features && e.features.length > 0) {
    const feature = e.features[0];
    const isoCode = feature?.properties?.shapeISO;

    console.log("isoCode >>> ", isoCode);

    if (isoCode) {
      // Extract governorate code from district code (e.g., "JO-AM-001" -> "JO-AM")
      const parts = isoCode.split("-");
      const govCode = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : isoCode;

      if (onGovernorateClick) {
        onGovernorateClick(govCode);
      }
    }
  }
}
