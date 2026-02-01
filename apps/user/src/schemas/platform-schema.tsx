import * as z from "zod";

export const platformSchema = ({
  errorMessages,
}: {
  errorMessages: Record<string, string>;
}) =>
  z.object({
    name_ar: z.string(errorMessages.required).min(1),
    name_en: z.string(errorMessages.required).min(1),
    url: z.string(errorMessages.required).url(errorMessages.invalidUrl),
  });

export type PlatformSchema = z.infer<ReturnType<typeof platformSchema>>;
