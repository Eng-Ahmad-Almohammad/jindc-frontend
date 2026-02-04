"use client";

import { Lang, getLocales } from "@workspace/i18n";
import { Home, SearchX } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import React from "react";

export function NotFoundPage() {
  const pathname = usePathname();
  const lang = useMemo(() => pathname.split("/")[1] as Lang, [pathname]);
  const locale = useMemo(() => getLocales(lang), [lang]);

  const { title, description, backHome } = locale.common.global.notFound;

  const handleBackToHome = useCallback(() => {
    window.location.href = `/${lang}/`;
  }, [lang]);

  return (
    <html>
      <body className="flex flex-col items-center justify-center w-screen h-screen">
        <main
          className="flex h-fit my-auto flex-col items-center justify-center px-6 py-16"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <div className="flex max-w-md flex-col items-center gap-8 text-center">
            <div className="relative">
              <div className="rounded-full bg-default-100 p-6 dark:bg-default-50/50">
                <SearchX
                  className="size-16 text-default-400 dark:text-default-500"
                  strokeWidth={1.25}
                  aria-hidden
                />
              </div>
              <span
                className="absolute -bottom-1 -right-1 rounded-full bg-danger/10 px-3 py-1 text-2xl font-bold tabular-nums text-danger dark:bg-danger/20"
                aria-hidden
              >
                404
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {title}
              </h1>
              <p className="text-base text-default-500 dark:text-default-400">
                {description}
              </p>
            </div>

            <button
              onClick={handleBackToHome}
              type="button"
              className="min-w-[200px] flex items-center justify-center gap-2 font-medium bg-primary text-white px-4 py-2 rounded-md cursor-pointer hover:opacity-80 transition-all duration-300"
            >
              <Home className="size-5" aria-hidden />
              <span>{backHome}</span>
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
