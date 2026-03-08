"use client";

import { Lang, Locale, ar, getLocales } from "@workspace/i18n";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";

/**
 * Persists the selected language in a cookie for routing fallbacks.
 */
function setLangCookie({ lang }: { lang: Lang }) {
  document.cookie = `lang=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

export function useI18n() {
  const params = useParams();
  const lang = (params?.lang as Lang | undefined) ?? "ar";
  const pathName = usePathname();
  const router = useRouter();

  const locale: Locale = useMemo(
    () => getLocales(lang as Lang) as Locale,
    [lang],
  );

  const isRtl: boolean = useMemo(() => lang === "ar", [lang]);

  const dir: "rtl" | "ltr" = useMemo(
    () => (lang === "ar" ? "rtl" : "ltr"),
    [lang],
  );

  const toggleLang = async () => {
    const parts = pathName.split("/");
    const newLang = lang === "ar" ? "en" : "ar";
    parts[1] = newLang;

    setLangCookie({ lang: newLang as Lang });
    router.push(`${parts.join("/")}`);
  };

  const switchLang = async (lang: Lang) => {
    const parts = pathName.split("/");
    parts[1] = lang;

    setLangCookie({ lang });
    router.push(`${parts.join("/")}`);
  };

  return {
    lang: lang as Lang,
    locale: (locale || ar) as Locale,
    isRtl,
    dir,
    toggleLang,
    switchLang,
  };
}
