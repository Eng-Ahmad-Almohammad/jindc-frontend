import * as z from "zod";

export const transferToResearcherSchema = ({
  errorMessages,
}: {
  errorMessages: {
    reasonRequired: string;
    reasonMinLength: string;
    acknowledgementRequired: string;
  };
}) =>
  z.object({
    reason: z
      .string({ error: errorMessages.reasonRequired })
      .min(2, errorMessages.reasonMinLength),
    terms_accepted: z.refine((v) => v === true, {
      message: errorMessages.acknowledgementRequired,
    }),
    service_instruction: z.string().optional(),
  });

export type TransferToResearcherSchema = z.infer<
  ReturnType<typeof transferToResearcherSchema>
>;
