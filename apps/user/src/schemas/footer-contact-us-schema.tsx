import { compareTime, timeSchema } from "@/schemas";
import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { phoneNumberSchema, textFieldSchema } from "./shared";

export const footerContactUsSchema = ({ locale }: { locale: Locale }) =>
  z
    .object({
      address_ar: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
      address_en: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
      phone_number: phoneNumberSchema({ locale }),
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
