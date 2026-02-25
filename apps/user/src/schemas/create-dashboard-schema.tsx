import * as z from "zod";

export const createDashboardSchema = () =>
  z.object({
    name_en: z.string().min(1),
    name_ar: z.string().min(1),
    entity_id: z.string().min(1),
    superset_dashboard_id_ar: z.string().min(1),
    superset_dashboard_title_ar: z.string().optional(),
    superset_dashboard_id_en: z.string().min(1),
    superset_dashboard_title_en: z.string().optional(),
    description_en: z.string().optional(),
    description_ar: z.string().optional(),
    section_name_en: z.string().optional(),
    section_name_ar: z.string().optional(),
  });

export type CreateDashboardSchema = z.infer<
  ReturnType<typeof createDashboardSchema>
>;
