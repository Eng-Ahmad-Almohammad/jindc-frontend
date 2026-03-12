import { Locale } from "@workspace/i18n";
import { emailSchema } from "@workspace/schemas";
import * as z from "zod";

export const signInSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    email: emailSchema({ locale }),
    password: z
      .string({
        message: locale.web.auth.validation.passwordRequired,
      })
      .min(1, { message: locale.web.auth.validation.passwordRequired }),
  });

export type SignInSchema = z.infer<ReturnType<typeof signInSchema>>;
