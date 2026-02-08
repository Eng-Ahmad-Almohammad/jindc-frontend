import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { textFieldSchema } from "@workspace/schemas";

export const footerHelpCenterSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    name_en: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    description_ar: textFieldSchema({ locale, minLength: 2, maxLength: 1000 }),
    description_en: textFieldSchema({ locale, minLength: 2, maxLength: 1000 }),
  });

export type FooterHelpCenterSchema = z.infer<
  ReturnType<typeof footerHelpCenterSchema>
>;
