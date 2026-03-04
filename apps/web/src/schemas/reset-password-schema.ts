import { Locale } from "@workspace/i18n";
import { passwordSchema } from "@workspace/schemas";
import * as z from "zod";

export const resetPasswordSchema = ({ locale }: { locale: Locale }) =>
  z
    .object({
      password: passwordSchema({ locale, minLength: 8 }),
      password_confirmation: z.string({
        error: locale.common.global.validation.required,
      }),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: locale.web.auth.validation.passwordMismatch,
      path: ["password_confirmation"],
    });

export type ResetPasswordSchema = z.infer<
  ReturnType<typeof resetPasswordSchema>
>;
