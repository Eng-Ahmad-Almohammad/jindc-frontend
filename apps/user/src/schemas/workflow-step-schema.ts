import { Locale } from "@workspace/i18n";
import { numberSchema } from "@workspace/schemas";
import * as z from "zod";

export const workflowStepFormSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    required_days: numberSchema({
      locale,
      type: "positiveInteger",
    }),
  });

export type WorkflowStepFormSchema = z.infer<
  ReturnType<typeof workflowStepFormSchema>
>;
