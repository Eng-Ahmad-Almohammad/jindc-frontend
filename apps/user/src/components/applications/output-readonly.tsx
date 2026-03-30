"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { Locale, useI18n } from "@workspace/i18n";
import { localize } from "@workspace/i18n";
import type { ContentDetail } from "@workspace/types";
import { fileNameFromApplicationDownloadPath } from "@workspace/utils";
import { Info } from "lucide-react";
import { Download } from "lucide-react";
import React, { useMemo } from "react";

export function OutputReadonly({
  content,
  requestDataDetails,
  downloadLabel,
}: {
  content: ContentDetail | null;
  requestDataDetails: Locale["user"]["applications"]["requestDataDetails"];
  downloadLabel: string;
}) {
  const { lang } = useI18n();
  const outputObj = useMemo(() => {
    const output = (content as unknown as { output?: unknown })?.output;
    return output && typeof output === "object"
      ? (output as Record<string, unknown>)
      : null;
  }, [content]);

  const outputText = useMemo(() => {
    const text =
      typeof outputObj?.output_text === "string"
        ? (outputObj.output_text as string)
        : null;
    return text;
  }, [outputObj]);

  const fallbackText =
    localize({
      key: "output_text",
      object: content,
      lang,
    }) ?? "—";

  const resolvedText =
    outputText && outputText.trim().length > 0 ? outputText : null;

  const textToShow = resolvedText ?? fallbackText;

  const attachments = useMemo(() => {
    const raw = outputObj?.attachments;
    if (!raw) return [];
    if (typeof raw === "string") {
      return [
        {
          key: raw,
          href: raw,
          filename: fileNameFromApplicationDownloadPath(raw),
        },
      ];
    }

    if (Array.isArray(raw)) {
      return raw
        .map((item) => {
          if (typeof item === "string") return item;
          if (item && typeof item === "object") {
            const obj = item as Record<string, unknown>;
            const url = obj.url ?? obj.file ?? obj.path;
            if (typeof url !== "string") return null;
            return url;
          }
          return null;
        })
        .filter((u): u is string => typeof u === "string" && u.length > 0)
        .map((href, index) => ({
          key: `${href}-${index}`,
          href,
          filename: fileNameFromApplicationDownloadPath(href),
        }));
    }

    return [];
  }, [outputObj]);

  if (attachments.length === 0) return <>{textToShow}</>;

  return (
    <div className="flex flex-col gap-3">
      {resolvedText ? <div>{textToShow}</div> : null}
      <div className="flex flex-col gap-2">
        <div className="text-sm flex items-center gap-2 font-medium text-default-600">
          <Info className="size-4 shrink-0" />
          {requestDataDetails.outputAttachments}
        </div>
        <div className="flex flex-col gap-2">
          {attachments.map(({ href, filename, key }, index) => {
            const finalHref =
              href.startsWith("/api/") || href.startsWith("/files/")
                ? `${BASE_BACKEND_API}${href}`
                : href;
            return (
              <div
                key={key}
                className="flex flex-col gap-2 rounded-xl border border-default-200 bg-content1/60 p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex min-w-0 flex-1 items-center">
                  <span className="truncate text-sm font-medium text-foreground">
                    {filename || `File ${index + 1}`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <Button
                    type="button"
                    as="a"
                    href={finalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    startContent={<Download className="size-4" />}
                  >
                    {downloadLabel}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
