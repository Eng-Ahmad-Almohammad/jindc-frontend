import * as z from "zod";

export const createKPISchema = () =>
  z.object({
    name_en: z.string().min(1),
    name_ar: z.string().min(1),
    superset_chart_id: z.string().min(1),
    icon: z.string().min(1),
    description_en: z.string().optional(),
    description_ar: z.string().optional(),
    refresh_period: z.enum(["year", "quarter"]).optional(),
    positive_change_color: z.string().min(1),
    negative_change_color: z.string().min(1),
    unit_en: z.string().min(1),
    unit_ar: z.string().min(1),
    previous_value: z.string().optional(),
    placements: z.array(
      z.object({
        id: z.string().optional(),
        place: z.enum(["main", "gov", "topic"]),
      }),
    ),
  });

export type CreateKPISchema = z.infer<ReturnType<typeof createKPISchema>>;
