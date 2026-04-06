"use client";

import React from "react";

export type MetadataPreviewValueFormatOptions = {
  dir?: "rtl" | "ltr";
  lang?: string;
};

export function formatMetadataPreviewValue(
  value: string | string[] | undefined,
  empty: string,
  options?: MetadataPreviewValueFormatOptions,
) {
  const dir = options?.dir ?? "ltr";
  const lang = options?.lang ?? (dir === "rtl" ? "ar" : "en");

  if (value === undefined || value === null) {
    return (
      <span dir={dir} lang={lang} className="text-base font-medium">
        {empty}
      </span>
    );
  }
  if (Array.isArray(value)) {
    const filtered = value.map((s) => s.trim()).filter(Boolean);
    if (filtered.length === 0) {
      return (
        <span dir={dir} lang={lang} className="text-base font-medium">
          {empty}
        </span>
      );
    }
    return (
      <div dir={dir} lang={lang} className="flex flex-wrap gap-2">
        {filtered.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="rounded-md bg-default-100 px-2 py-1 text-sm text-default-800 dark:bg-default-50/10 dark:text-default-200"
            dir={dir}
            lang={lang}
          >
            {word}
          </span>
        ))}
      </div>
    );
  }
  const t = value.trim();
  if (!t) {
    return (
      <span dir={dir} lang={lang} className="text-base font-medium">
        {empty}
      </span>
    );
  }
  return (
    <p
      dir={dir}
      lang={lang}
      className="whitespace-pre-wrap text-base font-medium leading-relaxed"
    >
      {t}
    </p>
  );
}
