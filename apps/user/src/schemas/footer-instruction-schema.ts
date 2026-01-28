import * as z from "zod";

export const footerInstructionSchema = () =>
  z.object({
    text_en: z.string().min(2).max(5000),
    text_ar: z.string().min(2).max(5000),
  });

export type FooterInstructionSchema = z.infer<
  ReturnType<typeof footerInstructionSchema>
>;
