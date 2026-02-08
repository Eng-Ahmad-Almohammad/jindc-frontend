import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const faqFooterSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    question_en: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    question_ar: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
    answer_en: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
    answer_ar: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
  });

export type FaqFooterSchema = z.infer<ReturnType<typeof faqFooterSchema>>;
