import { authAr } from "./auth";
import { commonAr } from "./common";
import { toastsAr } from "./toasts";
import { uiAr } from "./ui";
import { webAr } from "./web";

export const ar = {
  web: webAr,
  auth: authAr,
  ui: uiAr,
  common: commonAr,
  toasts: toastsAr,
};
