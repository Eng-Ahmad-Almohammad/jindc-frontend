import { authAr, authEn } from "./auth";
import { globalAr, globalEn } from "./global";

export const toastsAr = {
  ...authAr,
  ...globalAr,
};

export const toastsEn = {
  ...authEn,
  ...globalEn,
};
