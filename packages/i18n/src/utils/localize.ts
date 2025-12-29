import { Lang } from "@workspace/i18n";

export const localize = ({
  object,
  lang,
  key,
}: {
  lang: Lang;
  key: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  object?: Record<string, any> | null;
}): string | null | undefined =>
  ({
    ar: object?.[key + "_ar"],
    en: object?.[key + "_en"],
  })[lang] ||
  key ||
  null;
