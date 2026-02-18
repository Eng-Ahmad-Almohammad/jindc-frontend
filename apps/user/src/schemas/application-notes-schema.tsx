import * as z from "zod";
        import { Locale } from "@workspace/i18n";
export const applicationNotesSchema = ({ locale }: { locale: Locale }) => z.object({
  notes: z
    .string()
    .min(1, locale.user.applications.errorMessages.required),
});