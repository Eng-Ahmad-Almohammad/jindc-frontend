"use client";

import {
  Lang,
  Locale,
  ar,
  getLocales,
  setLangCookie,
  useLangCookieAction,
} from "@workspace/i18n";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";

async function persistLangCookie({
  lang,
  action,
}: {
  lang: "ar" | "en";
  action: ((arg: { lang: "ar" | "en" }) => Promise<void>) | null;
}) {
  if (action) {
    await action({ lang });
  } else {
    setLangCookie({ lang });
  }
}

export function useI18n() {
  const params = useParams();
  const lang = (params?.lang as Lang | undefined) ?? "ar";
  const pathName = usePathname();
  const router = useRouter();
  const setLangCookieAction = useLangCookieAction();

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

    await persistLangCookie({
      lang: newLang,
      action: setLangCookieAction,
    });
    router.push(`${parts.join("/")}`);
  };

  const switchLang = async (targetLang: Lang) => {
    const parts = pathName.split("/");
    parts[1] = targetLang;

    await persistLangCookie({
      lang: targetLang,
      action: setLangCookieAction,
    });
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
