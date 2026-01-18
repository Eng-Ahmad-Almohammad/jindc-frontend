import * as z from "zod";

export const footerToolsSchema = () =>
  z.object({
    generalInstructionsForStatisticalDataRequest: z.string().min(2).max(5000),
    generalInstructionsForTransferToResearcher: z.string().min(2).max(5000),
    assistance: z.string().min(2).max(5000),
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

export type FooterToolsSchema = z.infer<ReturnType<typeof footerToolsSchema>>;
