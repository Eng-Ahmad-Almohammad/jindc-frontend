import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const deleteAccountSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    password: z
      .string({
        error: locale.common.global.validation.required,
      })
      .min(1, locale.common.global.validation.required),
  });

export type DeleteAccountSchema = z.infer<
  ReturnType<typeof deleteAccountSchema>
>;
