import * as z from "zod";

const columnSchema = () =>
  z.object({
    name: z.string().min(1),
    label: z.string().min(1),
  });

export const createDatasetSchema = () =>
  z.object({
    superset_id: z.string().min(1),
    selected_columns: z.array(columnSchema()),
    node: z.string().min(1),
    name_en: z.string().min(1),
    name_ar: z.string().min(1),
  });

export type CreateDatasetSchema = z.infer<
  ReturnType<typeof createDatasetSchema>
>;
