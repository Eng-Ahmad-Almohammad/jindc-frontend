import { Locale } from "@workspace/i18n";
import {
  emailSchema,
  passwordSchema,
  textFieldSchema,
} from "@workspace/schemas";
import * as z from "zod";

export const signUpSchema = ({ locale }: { locale: Locale }) =>
  z
    .object({
      first_name: textFieldSchema({
        locale,
        minLength: 2,
        maxLength: 20,
      }),
      last_name: textFieldSchema({
        locale,
        minLength: 2,
        maxLength: 20,
      }),
      email: emailSchema({ locale }),
      birthdate: z
        .string({
          error: locale.common.global.validation.required,
        })
        .refine(
          (dateStr) => {
            if (!dateStr) return false;
            const birth = new Date(dateStr);
            const today = new Date();
            let age = today.getFullYear() - birth.getFullYear();
            const monthDiff = today.getMonth() - birth.getMonth();
            if (
              monthDiff < 0 ||
              (monthDiff === 0 && today.getDate() < birth.getDate())
            ) {
              age--;
            }
            return age >= 18;
          },
          { message: locale.web.auth.validation.birthdayMinAge },
        ),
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
      password: passwordSchema({ locale, minLength: 8 }),
      password_confirmation: z.string({
        error: locale.common.global.validation.required,
      }),
      captcha_key: z.string().optional(),
      captcha_value: z
        .string({ error: locale.web.auth.validation.captchaRequired })
        .min(1, locale.web.auth.validation.captchaRequired),
      accept_policy: z.boolean().refine((v) => v === true, {
        message: locale.web.auth.validation.acceptTermsRequired,
      }),
      full_name: z.string().optional(),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: locale.web.auth.validation.passwordMismatch,
      path: ["password_confirmation"],
    });

export type SignUpSchema = z.infer<ReturnType<typeof signUpSchema>>;

/** API payload: SignUpSchema with countryCode + phoneNumber merged into phone_number */
export type SignUpApiPayload = Omit<
  SignUpSchema,
  "countryCode" | "phoneNumber"
> & { phone_number: string };
