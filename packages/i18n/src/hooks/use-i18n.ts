"use client";

import { Lang, Locale, ar, getLocales } from "@workspace/i18n";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";

export function useI18n() {
  const { lang } = useParams();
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

  const toggleLang = () => {
    const parts = pathName.split("/");
    parts[1] = lang === "ar" ? "en" : "ar";
    router.push(`${parts.join("/")}`);
  };

  const switchLang = (lang: Lang) => {
    const parts = pathName.split("/");
    parts[1] = lang;
    router.push(`${parts.join("/")}`);
  };

  return {
    lang: ((lang as Lang) || "ar") as Lang,
    locale: (locale || ar) as Locale,
    isRtl,
    dir,
    toggleLang,
    switchLang,
  };
}
