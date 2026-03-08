import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const profileDetailsSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    fullName: z.string().optional(),
    email: z.string().optional(),
    accountType: z.string().optional(),
    countryCode: z
      .string({
        error: locale.common.global.validation.required,
      })
      .min(1, locale.common.global.validation.required),
    phoneNumber: z
      .string({
        error: locale.common.global.validation.required,
      })
      .min(9, locale.common.global.validation.phone)
      .max(12, locale.common.global.validation.phone)
      .regex(/^\d+$/, locale.common.global.validation.phone),
  });

export type ProfileDetailsSchema = z.infer<
  ReturnType<typeof profileDetailsSchema>
>;
