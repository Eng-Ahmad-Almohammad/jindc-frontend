import * as z from "zod";

export const faqFooterSchema = () =>
  z.object({
    question_en: z.string().optional(),
    question_ar: z.string().optional(),
    answer_en: z.string().optional(),
    answer_ar: z.string().optional(),
    faqs: z.array(
      z.object({
        id: z.string(),
        question_en: z.string().min(2).max(5000),
        question_ar: z.string().min(2).max(5000),
        answer_en: z.string().min(2).max(5000),
        answer_ar: z.string().min(2).max(5000),
      }),
    ),
  });

export type FaqFooterSchema = z.infer<ReturnType<typeof faqFooterSchema>>;
