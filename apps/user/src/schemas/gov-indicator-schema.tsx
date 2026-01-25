import * as z from "zod";

export const govIndicatorSchema = () =>
  z.object({
    name_en: z.string().min(1),
    name_ar: z.string().min(1),
    kpi_id: z.string().min(1),
  });

export type GovIndicatorSchema = z.infer<ReturnType<typeof govIndicatorSchema>>;
