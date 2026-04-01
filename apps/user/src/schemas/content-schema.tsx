import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const contentSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 100,
    }),
    name_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 100,
    }),
    description_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 500,
    }),
    description_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 500,
    }),
    metadata: z.object({
      icon: z.string().min(1),
      isMinistryPlanningIndicator: z.boolean().optional(),
    }),
  });

export const folderSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 100,
    }),
    name_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 100,
    }),
  });

export type ContentSchema = z.infer<ReturnType<typeof contentSchema>>;
export type FolderSchema = z.infer<ReturnType<typeof folderSchema>>;
