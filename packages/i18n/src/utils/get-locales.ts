import { ar, en } from "#locales";
import { Lang, Locale } from "#types";

export const getLocales = (lang: string | Lang): Locale =>
  (lang === "en" ? en : ar) as Locale;
