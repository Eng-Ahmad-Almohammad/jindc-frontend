import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const createDashboardSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    dashboard_tool: z.enum(["superset", "floresh"]).optional(),
    entity_id: z.string().min(1),
    section_name_en: z.string().optional(), // dummy for showing the section name in the preview box
    section_name_ar: z.string().optional(), // dummy for showing the section name in the preview box
    superset_dashboard_id_ar: z.string().min(1),
    superset_dashboard_id_en: z.string().min(1),
    floresh_empeded_url_en: z.string().optional(),
    floresh_empeded_url_ar: z.string().optional(),
    superset_dashboard_title_ar: z.string().optional(), // (dummy) for showing the dashboard title in the preview box
    superset_dashboard_title_en: z.string().optional(), // (dummy) for showing the dashboard title in the preview box
    name_en: textFieldSchema({ locale, minLength: 1, maxLength: 100 }),
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 100 }),
    description_en: textFieldSchema({ locale, minLength: 1, maxLength: 500 }),
    description_ar: textFieldSchema({ locale, minLength: 1, maxLength: 500 }),
  });

export type CreateDashboardSchema = z.infer<
  ReturnType<typeof createDashboardSchema>
>;
