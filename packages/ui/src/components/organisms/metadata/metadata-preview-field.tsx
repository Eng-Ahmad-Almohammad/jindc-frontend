"use client";

import { useI18n } from "@workspace/i18n";
import { FileText } from "lucide-react";
import React from "react";
import { formatMetadataPreviewValue } from "./metadata-preview-value-format";

/**
 * Column labels follow the app locale (both can be Arabic in ar UI).
 * Values use the column language: Arabic column = rtl/ar, English column = ltr/en.
 */
function LangBox({
  label,
  valueDir,
  valueLang,
  children,
}: {
  label: string;
  valueDir: "rtl" | "ltr";
  valueLang: string;
  children: React.ReactNode;
}) {
  const { lang } = useI18n();
  const isAppArabic = lang === "ar";
  const labelDir = isAppArabic ? "rtl" : "ltr";
  const labelLang = isAppArabic ? "ar" : "en";
  const labelClass = isAppArabic
    ? "mb-2 text-xs font-medium leading-normal tracking-normal text-default-500"
    : "mb-2 text-xs font-semibold uppercase tracking-wide text-default-500";

  return (
    <div className="rounded-xl border border-default-200 bg-content1 p-4 shadow-sm dark:border-default-100/30 dark:bg-default-50/5">
      <p className={labelClass} dir={labelDir} lang={labelLang}>
        {label}
      </p>
      <div
        className="min-w-0 text-start text-default-900 dark:text-default-100"
        dir={valueDir}
        lang={valueLang}
      >
        {children}
      </div>
    </div>
  );
}

export function MetadataPreviewField({
  icon = <FileText className="size-4 shrink-0" />,
  title,
  valueAr,
  valueEn,
  arColumnLabel,
  enColumnLabel,
  emptyLabel,
  stackLanguages = false,
}: {
  icon?: React.ReactNode;
  title: string;
  valueAr?: string | string[];
  valueEn?: string | string[];
  arColumnLabel: string;
  enColumnLabel: string;
  emptyLabel: string;
  stackLanguages?: boolean;
}) {
  const { lang, dir } = useI18n();
  const isAppArabic = lang === "ar";
  const titleLang = isAppArabic ? "ar" : "en";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-default-600" dir={dir}>
        {icon}
        <span className="text-sm font-medium" dir={dir} lang={titleLang}>
          {title}
        </span>
      </div>
      <div
        className={
          stackLanguages
            ? "flex w-full flex-col gap-3"
            : "grid grid-cols-1 gap-3 sm:grid-cols-2"
        }
        dir={dir}
      >
        <LangBox label={arColumnLabel} valueDir="rtl" valueLang="ar">
          {formatMetadataPreviewValue(valueAr, emptyLabel, {
            dir: "rtl",
            lang: "ar",
          })}
        </LangBox>
        <LangBox label={enColumnLabel} valueDir="ltr" valueLang="en">
          {formatMetadataPreviewValue(valueEn, emptyLabel, {
            dir: "ltr",
            lang: "en",
          })}
        </LangBox>
      </div>
    </div>
  );
}
