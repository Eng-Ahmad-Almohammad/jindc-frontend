"use client";

import { PreservedKeys } from "@workspace/constants";
import { Lang, Locale, ar, getLocales } from "@workspace/i18n";
import { setCookieAction } from "@workspace/utils";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";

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

    await setCookieAction(PreservedKeys.LANG, newLang);

    router.push(`${parts.join("/")}`);
  };

  const switchLang = async (lang: Lang) => {
    const parts = pathName.split("/");
    parts[1] = lang;

    await setCookieAction(PreservedKeys.LANG, lang);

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
