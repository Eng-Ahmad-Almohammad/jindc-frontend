import { Locale } from "@workspace/i18n";
import {
  emailSchema,
  passwordSchema,
  phoneNumberSchema,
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
      phone_number: phoneNumberSchema({ locale }),
      password: passwordSchema({ locale, minLength: 8 }),
      password_confirmation: z.string({
        error: locale.common.global.validation.required,
      }),
      captcha_token: z.string().optional(),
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
