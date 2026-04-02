import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const applicationNotesSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    notes: z
      .string(locale.user.applications.errorMessages.required)
      .min(1, locale.user.applications.errorMessages.required),
    directorate_id: z.string().optional(),
    department_id: z.string().optional(),
    output_text: z.string().optional(),
    output_attachments: z.any().optional(),
    output_existing_attachments: z.array(z.string()).optional(),
    officer_files: z.array(z.instanceof(File)).optional(),
  });

export type ApplicationNotesSchema = z.infer<
  ReturnType<typeof applicationNotesSchema>
>;
