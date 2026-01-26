import { CityCode } from "@workspace/types";

import { GOVERNORATE } from "./governorates";

export const governorateNeighborsMapping: Record<
  CityCode,
  { ar: string; en: string; code: CityCode }[]
> = {
  "JO-AJ": [
    GOVERNORATE["JO-IR"],
    GOVERNORATE["JO-JA"],
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-AM"],
  ],
  "JO-AM": [
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-MD"],
    GOVERNORATE["JO-AZ"],
    GOVERNORATE["JO-MA"],
    GOVERNORATE["JO-AQ"],
    GOVERNORATE["JO-MN"],
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-JA"],
    GOVERNORATE["JO-AJ"],
    GOVERNORATE["JO-KA"],
  ],
  "JO-AQ": [GOVERNORATE["JO-MN"]],
  "JO-AT": [GOVERNORATE["JO-KA"], GOVERNORATE["JO-MN"]],
  "JO-AZ": [
    GOVERNORATE["JO-AM"],
    GOVERNORATE["JO-MA"],
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-JA"],
  ],
  "JO-BA": [
    GOVERNORATE["JO-AM"],
    GOVERNORATE["JO-MD"],
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-JA"],
    GOVERNORATE["JO-KA"],
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-AZ"],
  ],
  "JO-IR": [GOVERNORATE["JO-JA"], GOVERNORATE["JO-AJ"], GOVERNORATE["JO-MA"]],
  "JO-JA": [GOVERNORATE["JO-AJ"], GOVERNORATE["JO-IR"]],
  "JO-KA": [
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-MN"],
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-AM"],
    GOVERNORATE["JO-MD"],
    GOVERNORATE["JO-BA"],
  ],
  "JO-MA": [GOVERNORATE["JO-AQ"], GOVERNORATE["JO-KA"], GOVERNORATE["JO-AT"]],
  "JO-MD": [GOVERNORATE["JO-AM"], GOVERNORATE["JO-KA"]],
  "JO-MN": [GOVERNORATE["JO-AM"], GOVERNORATE["JO-IR"], GOVERNORATE["JO-AZ"]],
};
