import { Locale } from "@workspace/i18n";
import { colorSchema, textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const createTrendingKPISchema = ({ locale }: { locale: Locale }) =>
  z.object({
    place: z.enum(["main", "gov", "topic", "section"]).optional(),
    superset_chart_id: z.string().min(1),
    superset_chart_name: z.string().optional(),
    section_placements: z
      .array(
        z.object({
          id: z.string().min(1),
          name: z.string().optional(),
          place: z.enum(["main", "gov", "topic", "section"]).optional(),
        }),
      )
      .optional(),
    topic_placements: z
      .array(
        z.object({
          id: z.string().min(1),
          name: z.string().optional(),
        }),
      )
      .optional(),
    placements: z.array(
      z.object({
        id: z.string().optional(),
        gov_code: z.string().optional(),
        name: z.string().optional(),
      }),
    ),
    source_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    source_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    icon: z.string().min(1),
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
    x_axis_label_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    x_axis_label_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    y_axis_label_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    y_axis_label_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
    }),
    positive_change_color: colorSchema({
      locale,
    }),
    negative_change_color: colorSchema({
      locale,
    }),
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
    description_en: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
      isOptional: true,
    }),
    description_ar: textFieldSchema({
      locale,
      minLength: 1,
      maxLength: 255,
      isOptional: true,
    }),
  });

export type CreateTrendingKPISchema = z.infer<
  ReturnType<typeof createTrendingKPISchema>
>;

export type CreateTrendingKpiBody = Omit<
  CreateTrendingKPISchema,
  "placements"
> & {
  placements: {
    place_id?: string;
    topic_id?: string;
    place?: "main" | "gov" | "topic" | "section";
  }[];
};

export const updateTrendingKPISchema = ({ locale }: { locale: Locale }) =>
  createTrendingKPISchema({ locale }).omit({
    placements: true,
    superset_chart_id: true,
  });

export type UpdateTrendingKPIFormSchema = z.infer<
  ReturnType<typeof updateTrendingKPISchema>
>;
