import type { EmperorUIConfig } from "@js-empire/emperor-ui";
import { Lang, LangKey } from "@workspace/i18n";

export const getEmperorUIConfig = ({
  lang,
}: {
  lang: Lang;
}): EmperorUIConfig => ({
  layout: {
    withScaffold: false,
  },
  interLocalization: {
    languages: [LangKey.ARABIC, LangKey.ENGLISH],
    defaultLanguage: LangKey.ARABIC,
    isMultiLingual: true,
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
   
  },
});
