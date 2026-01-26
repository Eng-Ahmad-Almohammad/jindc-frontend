import * as z from "zod";

export const platformSchema = () =>
  z.object({
    name_ar: z.string("الاسم بالعربية مطلوب"),
    name_en: z.string().min(1, "English name is required"),
    url: z.string().min(1, "URL is required").url("Please enter a valid URL"),
  });

export type PlatformSchema = z.infer<ReturnType<typeof platformSchema>>;
