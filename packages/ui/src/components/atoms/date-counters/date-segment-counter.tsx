import type { Lang } from "@workspace/i18n";
import { DateSegmentCounterProps, cn } from "@workspace/ui";
import React from "react";

const localeConfig: Record<Lang, { dir: "ltr" | "rtl"; font: string }> = {
  en: {
    dir: "ltr",
    font: "font-sans",
  },
  ar: {
    dir: "rtl",
    font: "font-sans",
  },
};

export function DateSegmentCounter({
  value,
  label,
  lang,
  className,
}: DateSegmentCounterProps) {
  const config = localeConfig[lang] ?? localeConfig.en;

  const formattedValue =
    lang === "ar"
      ? value.toLocaleString("ar-EG", { maximumFractionDigits: 0 })
      : value.toLocaleString("en-US", { maximumFractionDigits: 0 });

  const displayLabel = label[lang] ?? label.en;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2",
        config?.font,
        className,
      )}
      dir={config?.dir}
      aria-label={displayLabel}
    >
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-green-1 text-white"
        aria-hidden="true"
      >
        ˄
      </button>

      <span className="text-2xl font-semibold text-black">{formattedValue}</span>

      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-green-1 text-white"
        aria-hidden="true"
      >
        ˅
      </button>
    </div>
  );
}


