import { Lang } from "@workspace/i18n";

export const localize = ({
  object,
  lang,
}: {
  lang: Lang;
  object: Partial<{ name_en: string; name_ar: string }>;
}): string | null =>
  ({
    en: object?.name_en,
    ar: object?.name_ar,
  })[lang] || null;
