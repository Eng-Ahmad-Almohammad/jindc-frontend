import { Locale } from "@workspace/i18n";
import { urlSchema } from "@workspace/schemas";
import * as z from "zod";

export const footerRightToAccessInformationSchema = ({
  locale,
}: {
  locale: Locale;
}) =>
  z.object({
    url: urlSchema({ locale }),
  });

export type FooterRightToAccessInformationSchema = z.infer<
  ReturnType<typeof footerRightToAccessInformationSchema>
>;
