import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const contentSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    name_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    description_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    description_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    metadata: z.object({
      icon: z.string().min(1),
    }),
  });

export const folderSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    name_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
  });

export type ContentSchema = z.infer<ReturnType<typeof contentSchema>>;
export type FolderSchema = z.infer<ReturnType<typeof folderSchema>>;
