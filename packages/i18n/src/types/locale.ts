import { i18n } from "#configs";
import { ar, en } from "#locales";

export type Lang = (typeof i18n)["locales"][number];

export type Locale = typeof ar | typeof en;
