import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const updateDashboardSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    entity_id: z.string().min(1),
    superset_dashboard_id_ar: z.string().optional(),
    superset_dashboard_id_en: z.string().optional(),
    name_en: textFieldSchema({ locale, minLength: 1, maxLength: 100 }),
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 100 }),
    description_en: textFieldSchema({ locale, minLength: 1, maxLength: 500 }),
    description_ar: textFieldSchema({ locale, minLength: 1, maxLength: 500 }),
  });

export type UpdateDashboardFormSchema = z.infer<
  ReturnType<typeof updateDashboardSchema>
>;
