export type CityCode =
  | "JO-AJ"
  | "JO-AM"
  | "JO-AQ"
  | "JO-AT"
  | "JO-AZ"
  | "JO-BA"
  | "JO-IR"
  | "JO-JA"
  | "JO-KA"
  | "JO-MA"
  | "JO-MD"
  | "JO-MN";

export type WardCode = `${CityCode}-${string}`;
