import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

export const roleFormSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name: textFieldSchema({ locale, minLength: 1, maxLength: 255 }),
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 255 }),
    description: textFieldSchema({ locale, minLength: 1, maxLength: 500 }),
    is_protected: z.boolean(),
    is_active: z.boolean(),
    one_user_only: z.boolean(),
  });

export type RoleFormSchema = z.infer<ReturnType<typeof roleFormSchema>>;
