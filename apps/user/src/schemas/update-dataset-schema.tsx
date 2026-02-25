import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

const columnSchema = () =>
  z.object({
    name: z.string().min(1),
    label: z.string().min(1),
  });

export const updateDatasetSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_en: textFieldSchema({ locale, minLength: 1, maxLength: 50 }),
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 50 }),
    selected_columns: z.array(columnSchema()),
  });

export type UpdateDatasetFormSchema = z.infer<
  ReturnType<typeof updateDatasetSchema>
>;
