import * as z from "zod";

export const footerPolicySchema = () =>
  z.object({
    title_en: z.string().min(2).max(255),
    title_ar: z.string().min(2).max(255),
    description_ar: z.string().min(2).max(5000),
    description_en: z.string().min(2).max(5000),
  });

export type FooterPolicySchema = z.infer<ReturnType<typeof footerPolicySchema>>;
