import * as z from "zod";

export const topicSchema = () =>
  z.object({
    name_ar: z.string().min(1).max(255),
    name_en: z.string().min(1).max(255),
    description_ar: z.string().min(1),
    description_en: z.string().min(1),
    metadata: z.object({
      icon: z.string().min(1),
    }),
  });

export type TopicSchema = z.infer<ReturnType<typeof topicSchema>>;
