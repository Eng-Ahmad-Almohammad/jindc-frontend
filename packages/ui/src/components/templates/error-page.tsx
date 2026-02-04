"use client";

import { Lang, getLocales } from "@workspace/i18n";
import { AlertCircle, Home, RotateCcw } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo } from "react";
import React from "react";

export function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const lang = useMemo(() => pathname.split("/")[1] as Lang, [pathname]);
  const locale = useMemo(() => getLocales(lang), [lang]);

  const { title, description, tryAgain, backHome } = locale.common.global.error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleBackToHome = useCallback(() => {
    window.location.href = `/${lang}/`;
  }, [lang]);

  const displayMessage = error?.message?.trim() || "Unknown error";

  return (
    <main
      className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 w-full max-w-4xl mx-auto"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="relative">
          <div className="rounded-full bg-danger/10 p-6 dark:bg-danger/20">
            <AlertCircle
              className="size-16 text-danger dark:text-danger"
              strokeWidth={1.25}
              aria-hidden
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="text-base text-default-500 dark:text-default-400">
            {description}
          </p>
        </div>

        <div className="w-full flex flex-col gap-2 text-start min-h-[200px]">
          <pre
            className="size-full overflow-x-auto overflow-y-auto rounded-lg border border-default-200 bg-default-50 px-4 py-3 text-left text-sm text-default-700 dark:border-default-100 dark:bg-default-100/50 dark:text-default-300"
            role="alert"
          >
            <code className="block min-h-[10vh] max-h-[50vh] p-3 overflow-y-scroll whitespace-pre-wrap wrap-break-word font-mono">
              {displayMessage}
            </code>
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={reset}
            type="button"
            className="min-w-[140px] flex items-center justify-center gap-2 font-medium bg-primary text-white px-4 py-2 rounded-md cursor-pointer hover:opacity-80 transition-all duration-300"
          >
            <RotateCcw className="size-5 shrink-0" aria-hidden />
            <span>{tryAgain}</span>
          </button>

          <button
            onClick={handleBackToHome}
            type="button"
            className="min-w-[140px] flex items-center justify-center gap-2 font-medium bg-default-200 text-foreground px-4 py-2 rounded-md cursor-pointer hover:bg-default-300 dark:bg-default-100 dark:hover:bg-default-200 transition-all duration-300"
          >
            <Home className="size-5 shrink-0" aria-hidden />
            <span>{backHome}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
