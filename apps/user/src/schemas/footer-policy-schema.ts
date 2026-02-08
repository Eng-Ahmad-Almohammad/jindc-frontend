import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { textFieldSchema } from "@workspace/schemas";

export const footerPolicySchema = ({ locale }: { locale: Locale }) =>
  z.object({
    title_en: textFieldSchema({ locale, minLength: 2, maxLength: 255 }),
    title_ar: textFieldSchema({ locale, minLength: 2, maxLength: 255 }),
    description_ar: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
    description_en: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
  });

export type FooterPolicySchema = z.infer<ReturnType<typeof footerPolicySchema>>;
