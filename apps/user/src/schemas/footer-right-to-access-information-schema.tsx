import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const footerRightToAccessInformationSchema = ({
  locale,
}: {
  locale: Locale;
}) =>
  z.object({
    url: z.url({
      message: locale.common.forms.shared.invalidUrl,
    }),
  });

export type FooterRightToAccessInformationSchema = z.infer<
  ReturnType<typeof footerRightToAccessInformationSchema>
>;
