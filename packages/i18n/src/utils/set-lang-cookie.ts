const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

/**
 * Persists the selected language in the "lang" cookie for routing fallbacks.
 * Used when switching language from any lang switcher in the project.
 */
export function setLangCookie({ lang }: { lang: "ar" | "en" }): void {
  if (typeof document === "undefined") return;
  document.cookie = `lang=${lang}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}
