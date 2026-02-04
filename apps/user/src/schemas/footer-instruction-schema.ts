import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { textFieldSchema } from "@workspace/schemas";

export const footerInstructionSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    text_en: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
    text_ar: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
  });

export type FooterInstructionSchema = z.infer<
  ReturnType<typeof footerInstructionSchema>
>;
