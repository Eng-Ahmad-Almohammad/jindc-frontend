"use client";
import { getContentTypeObject } from "@/hooks/helpers";
import { localize, useI18n } from "@workspace/i18n";
import { formatDate } from "date-fns";
import { Calendar } from "lucide-react";
import React from "react";

/** Content object detail from pool API (shape varies by content_type). */
type ContentDetail = Record<string, unknown> | null;

export function ViewHeader({
  icon,
  contentDetail,
  content_type_display,
}: {
  icon: React.ReactNode;
  contentDetail: ContentDetail;
  /** Content type for localized label (e.g. kpi, dataset). */
  content_type_display?: string;
}) {
  const { locale, lang } = useI18n();
  const { applicant } = locale.user.applications;

  const detail = contentDetail as {
    name_en?: string;
    name_ar?: string;
    created_at?: string;
    created_by?: { full_name?: string };
  } | null;

  const typeLabelObject = getContentTypeObject(
    content_type_display ?? (contentDetail?.type as string) ?? "",
  );
  const typeLabel = localize({
    key: "name",
    lang,
    object: typeLabelObject,
  });

  return (
    <div className="flex flex-wrap items-center border-b border-default-200 pb-6 justify-between gap-6">
      <div className="flex flex-1  gap-4">
        <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-xl [&>svg]:size-16">
          {icon}
        </div>
        <div className="flex min-w-0 flex-col gap-1 justify-center">
          <h2 className="text-2xl font-bold text-foreground">
            {typeLabel || (contentDetail?.type as string)}
          </h2>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-default-100 p-6 text-center">
        <span className="text-sm text-default-600">{applicant}</span>
        <span className="text-xs font-bold text-foreground">
          {detail?.created_by?.full_name ?? "—"}
        </span>
        <span className="mt-1 flex items-center justify-center gap-1.5 text-xs text-default-500">
          <Calendar className="size-3 shrink-0" />
          {detail?.created_at
            ? formatDate(new Date(detail.created_at), "HH:mm yyyy-MM-dd")
            : "—"}
        </span>
      </div>
    </div>
  );
}
