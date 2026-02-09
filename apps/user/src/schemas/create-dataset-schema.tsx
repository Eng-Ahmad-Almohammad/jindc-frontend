import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

const columnSchema = () =>
  z.object({
    name: z.string().min(1),
    label: z.string().min(1),
  });

export const createDatasetSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    superset_id: z.string().min(1),
    selected_columns: z.array(columnSchema()),
    node: z.string().min(1),
    name_en: textFieldSchema({ locale, minLength: 1, maxLength: 255 }),
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 255 }),
  });

export type CreateDatasetSchema = z.infer<
  ReturnType<typeof createDatasetSchema>
>;
