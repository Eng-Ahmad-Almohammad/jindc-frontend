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

export const statisticalDataRequestSchema = ({
  errorMessages,
}: {
  errorMessages: {
    detailsRequired: string;
    detailsMinLength: string;
    reasonRequired: string;
    directorateRequired: string;
    acknowledgementRequired: string;
  };
}) =>
  z.object({
    details: z
      .string({ error: errorMessages.detailsRequired })
      .min(2, errorMessages.detailsMinLength),
    reason: z.string({ error: errorMessages.reasonRequired }).min(1),
    directorate: z.string({ error: errorMessages.directorateRequired }).min(1),
    terms_accepted: z.refine((v) => v === true, {
      message: errorMessages.acknowledgementRequired,
    }),
    service_instruction: z.string().optional(),
  });

export type StatisticalDataRequestSchema = z.infer<
  ReturnType<typeof statisticalDataRequestSchema>
>;
