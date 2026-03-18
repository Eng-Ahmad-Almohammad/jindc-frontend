import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const StatisticalDataRequestReason = {
  RESEARCH: "research",
  MEDIA: "media",
  GOVERNMENT: "government",
  PERSONAL: "personal",
  OTHER: "other",
} as const;

export type StatisticalDataRequestReasonType =
  (typeof StatisticalDataRequestReason)[keyof typeof StatisticalDataRequestReason];

export const statisticalDataRequestSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    details: textFieldSchema({
      locale,
      minLength: 2,
      maxLength: 2000,
    }),
    reason: z.string({
      message: locale.common.global.validation.required,
    }),
    directorate: z.string({
      message: locale.common.global.validation.required,
    }),
    terms_accepted: z.boolean(),
    service_instruction: z.string().optional(),
  });

export type StatisticalDataRequestSchema = z.infer<
  ReturnType<typeof statisticalDataRequestSchema>
>;
