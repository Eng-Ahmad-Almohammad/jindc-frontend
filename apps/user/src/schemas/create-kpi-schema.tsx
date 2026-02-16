import { Locale } from "@workspace/i18n";
import { colorSchema, textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const createKPISchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    name_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    superset_chart_id: z.string().min(1),
    icon: z.string().min(1),
    description_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }).optional(),
    description_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }).optional(),
    refresh_period: z.enum(["year", "quarter"]).optional(),
    positive_change_color: colorSchema({
      locale,
    }),
    negative_change_color: colorSchema({
      locale,
    }),
    unit_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    unit_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    previous_value: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }).optional(),
    placements: z.array(
      z.object({
        id: z.string().optional(),
        place: z.enum(["main", "gov", "topic", "section"]),
      }),
    ),
  });

export type CreateKPISchema = z.infer<ReturnType<typeof createKPISchema>>;

export const updateKPISchema = ({ locale }: { locale: Locale }) =>
  createKPISchema({ locale }).extend({
    icon_color: z.string().optional(),
  });

export type UpdateKPIFormSchema = z.infer<ReturnType<typeof updateKPISchema>>;

export type UpdateKPIPayload = Partial<CreateKPISchema> & {
  icon_color?: string;
};
