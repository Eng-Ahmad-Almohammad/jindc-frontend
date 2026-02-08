import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { textFieldSchema } from "@workspace/schemas";

export const eventSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    name_en: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    description_ar: textFieldSchema({ locale, minLength: 2, maxLength: 1000 }),
    description_en: textFieldSchema({ locale, minLength: 2, maxLength: 1000 }),
    place_ar: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    place_en: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    topic: z
      .string({
        message: locale.common.global.validation.requiredField,
      })
      .min(1, {
        message: locale.common.global.validation.requiredField,
      }),
    section: z.string().nullable().optional(),
    recurrence: z.enum(["no_repeat", "yearly", "monthly", "quarterly"]),
    event_color: z.string().min(1, {
      message: locale.common.global.validation.requiredField,
    }),
  });

export type EventSchema = z.infer<ReturnType<typeof eventSchema>>;
