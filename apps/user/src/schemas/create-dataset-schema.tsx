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
    superset_dataset_id: z.string().min(1),
    superset_table_name: z.string().optional(),
    selected_columns: z.array(columnSchema()),
    node: z.string().min(1),
    node_name_ar: z.string().optional(),
    node_name_en: z.string().optional(),
    name_en: textFieldSchema({ locale, minLength: 1, maxLength: 50 }),
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 50 }),
  });

export type CreateDatasetSchema = z.infer<
  ReturnType<typeof createDatasetSchema>
>;
