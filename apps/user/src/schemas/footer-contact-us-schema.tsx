import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const footerContactUsSchema = (locale: Locale) =>
  z.object({
    address_ar: z.string().min(2).max(255),
    address_en: z.string().min(2).max(255),
    phone: z.string().min(2).max(20),
    email: z.string().min(2).max(255),
    timeFrom: z.string().min(2).max(20),
    timeTo: z.string().min(2).max(20),
    dayFrom: z
      .enum(Object.keys(locale.common.global.days))
      .default(Object.keys(locale.common.global.days)[0] as string),
    dayTo: z
      .enum(Object.keys(locale.common.global.days))
      .default(Object.keys(locale.common.global.days)[4] as string),
  });

export type FooterContactUsSchema = z.infer<
  ReturnType<typeof footerContactUsSchema>
>;
