"use client";

import { useI18n } from "@workspace/i18n";
import { FileText } from "lucide-react";
import React from "react";
import { formatMetadataPreviewValue } from "./metadata-preview-value-format";

/** One language per box — e.g. Keywords (Arabic) / Keywords (English). */
export function MetadataPreviewSingleLanguageField({
  icon = <FileText className="size-4 shrink-0" />,
  title,
  value,
  emptyLabel,
  script,
}: {
  icon?: React.ReactNode;
  title: string;
  value?: string | string[];
  emptyLabel: string;
  script: "ar" | "en";
}) {
  const { lang, dir } = useI18n();
  const isAppArabic = lang === "ar";
  const titleLang = isAppArabic ? "ar" : "en";

  const valueDir = script === "ar" ? "rtl" : "ltr";
  const valueLang = script === "ar" ? "ar" : "en";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-default-600" dir={dir}>
        {icon}
        <span className="text-sm font-medium" dir={dir} lang={titleLang}>
          {title}
        </span>
      </div>
      <div
        className="rounded-xl border border-default-200 bg-content1 p-4 shadow-sm dark:border-default-100/30 dark:bg-default-50/5"
        dir={valueDir}
        lang={valueLang}
      >
        <div className="text-start text-default-900 dark:text-default-100">
          {formatMetadataPreviewValue(value, emptyLabel, { dir: valueDir, lang: valueLang })}
        </div>
      </div>
    </div>
  );
}
