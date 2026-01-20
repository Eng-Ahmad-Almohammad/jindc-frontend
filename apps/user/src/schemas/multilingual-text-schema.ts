import * as z from "zod";

export const multilingualTextSchema = ({
  maxLength = 5000,
  minLength = 2,
}: {
  maxLength?: number;
  minLength?: number;
}) =>
  z.object({
    textEn: z.string().min(minLength).max(maxLength),
    textAr: z.string().min(minLength).max(maxLength),
  });

export type MultilingualTextSchema = z.infer<
  ReturnType<typeof multilingualTextSchema>
>;
