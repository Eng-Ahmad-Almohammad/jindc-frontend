import { Locale } from "@workspace/i18n";
import { emailSchema, passwordSchema } from "@workspace/schemas";
import * as z from "zod";

export const signInSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    email: emailSchema({ locale }),
    password: passwordSchema({ locale, minLength: 8 }),
  });

export type SignInSchema = z.infer<ReturnType<typeof signInSchema>>;
