import { Lang, Locale, ar, en } from "@workspace/i18n";

export const getLocales = (lang: string | Lang): Locale =>
  (lang === "en" ? en : ar) as Locale;
