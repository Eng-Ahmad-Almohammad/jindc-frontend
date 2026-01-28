import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { textFieldSchema } from "./shared";

export const faqFooterSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    question_en: z.string().optional(),
    question_ar: z.string().optional(),
    answer_en: z.string().optional(),
    answer_ar: z.string().optional(),
    faqs: z.array(
      z.object({
        id: z.string(),
        question_en: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
        question_ar: textFieldSchema({ locale, minLength: 2, maxLength: 500 }),
        answer_en: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
        answer_ar: textFieldSchema({ locale, minLength: 2, maxLength: 5000 }),
      }),
    ),
  });

export type FaqFooterSchema = z.infer<ReturnType<typeof faqFooterSchema>>;
