import { Locale } from "@workspace/i18n";
import { emailSchema } from "@workspace/schemas";
import * as z from "zod";

export const forgotPasswordSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    email: emailSchema({ locale }),
  });

export type ForgotPasswordSchema = z.infer<
  ReturnType<typeof forgotPasswordSchema>
>;
