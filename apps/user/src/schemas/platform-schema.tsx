import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { textFieldSchema } from "@workspace/schemas";

export const platformSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({
      locale,
      maxLength: 500,
      minLength: 2,
    }),
    name_en: textFieldSchema({
      locale,
      maxLength: 500,
      minLength: 2,
    }),
    url: z.url(locale.common.forms.shared.invalidUrl),
  });

export type PlatformSchema = z.infer<ReturnType<typeof platformSchema>>;
