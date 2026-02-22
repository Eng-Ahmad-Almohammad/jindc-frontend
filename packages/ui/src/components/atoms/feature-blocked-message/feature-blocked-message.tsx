"use client";

import { Lang, getLocales } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { Lock } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export interface FeatureBlockedMessageProps {
  /** Localized name or description of the feature the user cannot access */
  feature: string;
  className?: string;
  onlyProvidedMessage?: boolean;
}

/**
 * Compact inline message that the user is not authorized to access a specific feature.
 * Use multiple times per page with different `feature` strings.
 */
export function FeatureBlockedMessage({
  feature,
  className,
  onlyProvidedMessage = false,
}: FeatureBlockedMessageProps) {
  const pathname = usePathname();
  const lang = useMemo(() => pathname.split("/")[1] as Lang, [pathname]);
  const locale = useMemo(() => getLocales(lang), [lang]);
  const message = useMemo(
    () =>
      onlyProvidedMessage
        ? feature
        : locale.common.global.unauthorized.featureBlocked.replace(
            "{feature}",
            feature,
          ),
    [locale, onlyProvidedMessage, feature],
  );

  return (
    <div
      role="status"
      aria-label={message}
      className={cn(
        "flex items-center gap-3 rounded-lg border border-warning/30 bg-warning/5 px-4 py-3 text-sm text-default-600 dark:text-default-500",
        className,
      )}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <Lock
        className="size-4 shrink-0 text-warning"
        strokeWidth={1.5}
        aria-hidden
      />
      <span>{message}</span>
    </div>
  );
}
