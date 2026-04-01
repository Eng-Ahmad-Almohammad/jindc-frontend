import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const externalEntitiesFormsSchema = ({ locale }: { locale: Locale }) => {
  const { errorMessages } = locale.user.externalEntitiesForms;

  return z.object({
    note: z.string(),
    template_files: z.array(z.instanceof(File)),
    liaison_officer_role: z
      .string()
      .min(1, { message: errorMessages.roleRequired }),
    directorate: z
      .string()
      .min(1, { message: errorMessages.directorateRequired }),
  });
};

export type ExternalEntitiesFormsSchema = z.infer<
  ReturnType<typeof externalEntitiesFormsSchema>
>;
