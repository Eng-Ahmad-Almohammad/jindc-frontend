import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const externalEntitiesFormsSchema = ({ locale }: { locale: Locale }) => {
  const { errorMessages } = locale.user.externalEntitiesForms;

  return z.object({
    notes: z.string(),
    files: z
      .array(z.instanceof(File))
      .min(1, { message: errorMessages.filesRequired }),
    role_id: z.string().min(1, { message: errorMessages.roleRequired }),
    directorate_id: z
      .string()
      .min(1, { message: errorMessages.directorateRequired }),
  });
};

export type ExternalEntitiesFormsSchema = z.infer<
  ReturnType<typeof externalEntitiesFormsSchema>
>;
