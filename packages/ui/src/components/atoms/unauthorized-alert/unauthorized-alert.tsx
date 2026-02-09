"use client";

import { Button } from "@heroui/react";
import { Lang, getLocales } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { ShieldX } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useCallback, useMemo } from "react";

export interface UnauthorizedAlertProps {
  className?: string;
  onBackHome?: () => void;
}

/**
 * Full-section UI that explains the user is not authorized to view the current page.
 * Uses locale from the current path (lang segment). Optional onBackHome for navigation.
 */
export function UnauthorizedAlert({
  className,
  onBackHome,
}: UnauthorizedAlertProps) {
  const pathname = usePathname();
  const lang = useMemo(() => pathname.split("/")[1] as Lang, [pathname]);
  const locale = useMemo(() => getLocales(lang), [lang]);
  const { title, description, backHome } = locale.common.global.unauthorized;

  const handleBackHome = useCallback(() => {
    if (onBackHome) {
      onBackHome();
    } else {
      window.location.href = `/${lang}/`;
    }
  }, [lang, onBackHome]);

  return (
    <main
      className={cn(
        "flex min-h-[60vh] flex-col items-center justify-center px-6 py-16 w-full max-w-2xl mx-auto",
        className,
      )}
      dir={lang === "ar" ? "rtl" : "ltr"}
      role="region"
      aria-labelledby="unauthorized-title"
    >
      <section className="flex flex-col items-center gap-8 text-center">
        <div className="relative">
          <div
            className="rounded-full bg-warning/10 dark:bg-warning/20 p-6 ring-4 ring-warning/20 dark:ring-warning/30"
            aria-hidden
          >
            <ShieldX
              className="size-14 text-warning dark:text-warning"
              strokeWidth={1.5}
              aria-hidden
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h1
            id="unauthorized-title"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            {title}
          </h1>
          <p className="text-base text-default-500 dark:text-default-400 max-w-md leading-relaxed">
            {description}
          </p>
        </div>

        {onBackHome && (
          <Button
            color="primary"
            size="sm"
            onPress={handleBackHome}
            className="min-w-[160px] font-medium"
          >
            {backHome}
          </Button>
        )}
      </section>
    </main>
  );
}
