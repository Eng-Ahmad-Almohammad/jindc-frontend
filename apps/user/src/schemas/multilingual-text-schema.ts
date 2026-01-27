import * as z from "zod";

export const multilingualTextSchema = ({
  maxLength = 5000,
  minLength = 2,
}: {
  maxLength?: number;
  minLength?: number;
}) =>
  z.object({
    text_en: z.string().min(minLength).max(maxLength),
    text_ar: z.string().min(minLength).max(maxLength),
  });

export type MultilingualTextSchema = z.infer<
  ReturnType<typeof multilingualTextSchema>
>;
