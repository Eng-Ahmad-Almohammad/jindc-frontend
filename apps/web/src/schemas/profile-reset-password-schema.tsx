import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const profileResetPasswordSchema = ({ locale }: { locale: Locale }) =>
  z
    .object({
      currentPassword: z
        .string({
          required_error: locale.common.global.validation.required,
        })
        .min(1, locale.common.global.validation.required),
      newPassword: z
        .string({
          required_error: locale.common.global.validation.required,
        })
        .min(8, locale.common.global.validation.minLength.replace("NUMBER", "8")),
      confirmPassword: z
        .string({
          required_error: locale.common.global.validation.required,
        })
        .min(1, locale.common.global.validation.required),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: locale.web.profile.resetPassword.mismatch,
      path: ["confirmPassword"],
    });

export type ProfileResetPasswordSchema = z.infer<
  ReturnType<typeof profileResetPasswordSchema>
>;

