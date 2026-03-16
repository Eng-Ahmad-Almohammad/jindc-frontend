import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const directorateFormSchema = ({ locale }: { locale: Locale }) =>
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
    is_active: z.boolean(),
  });

export const departmentFormSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    directorate: z.string().min(1),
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
    is_active: z.boolean(),
  });

export type DirectorateFormSchema = z.infer<
  ReturnType<typeof directorateFormSchema>
>;
export type DepartmentFormSchema = z.infer<
  ReturnType<typeof departmentFormSchema>
>;
