import { Locale } from "@workspace/i18n";
import * as z from "zod";

export const footerSocialMediaLinkSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    icon: z.string({
      message: locale.common.forms.shared.requiredField,
    }),
    url: z.url({
      message: locale.common.forms.shared.invalidUrl,
    }),
  });

export type FooterSocialMediaLinkSchema = z.infer<
  ReturnType<typeof footerSocialMediaLinkSchema>
>;
