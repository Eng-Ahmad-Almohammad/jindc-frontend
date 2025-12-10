import { toastsAr, toastsEn } from "@workspace/i18n";

export type ToastKey = keyof typeof toastsAr & keyof typeof toastsEn;
