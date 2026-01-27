import { compareTime, timeSchema } from "@/schemas";
import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const footerContactUsSchema = (locale: Locale) =>
  z
    .object({
      address_ar: z.string().min(2).max(255),
      address_en: z.string().min(2).max(255),
      phone_number: z.string().refine((value) => /^\+9627\d{8}$/.test(value), {
        message: locale.common.global.validation.phone,
      }),
      email: z.email({ message: locale.common.global.validation.email }),
      timeFrom: timeSchema,
      timeTo: timeSchema,
      dayFrom: z
        .enum(Object.keys(locale.common.global.days))

        .default(Object.keys(locale.common.global.days)[0] as string),
      dayTo: z
        .enum(Object.keys(locale.common.global.days))

        .default(Object.keys(locale.common.global.days)[4] as string),
    })
    .refine(
      (data) =>
        compareTime(
          data.timeFrom ?? { hour: 0, minute: 0 },
          data.timeTo ?? { hour: 0, minute: 0 },
        ),
      {
        message: locale.common.global.validation?.timeToAfterTimeFrom,
        path: ["timeTo"],
      },
    );

export type FooterContactUsSchema = z.infer<
  ReturnType<typeof footerContactUsSchema>
>;
