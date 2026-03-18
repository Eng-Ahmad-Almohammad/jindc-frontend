"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { Locale, useI18n } from "@workspace/i18n";
import { localize } from "@workspace/i18n";
import type { ContentDetail } from "@workspace/types";
import { Info } from "lucide-react";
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

  const text =
    (typeof outputObj?.output_text === "string"
      ? (outputObj.output_text as string)
      : null) ??
    localize({
      key: "output_text",
      object: content,
      lang,
    }) ??
    "—";

  const attachments = useMemo(() => {
    const raw = outputObj?.attachments;
    if (!raw) return [];
    if (typeof raw === "string") return [raw];

    if (Array.isArray(raw)) {
      return raw
        .map((item) => {
          if (typeof item === "string") return item;
          if (item && typeof item === "object") {
            const obj = item as Record<string, unknown>;
            const url = obj.url ?? obj.file ?? obj.path;
            return typeof url === "string" ? url : null;
          }
          return null;
        })
        .filter((u): u is string => typeof u === "string" && u.length > 0);
    }

    return [];
  }, [outputObj]);

  if (attachments.length === 0) return <>{text}</>;

  return (
    <div className="flex flex-col gap-3">
      <div>{text}</div>
      <div className="flex flex-col gap-2">
        <div className="text-sm flex items-center gap-2 font-medium text-default-600">
          <Info className="size-4 shrink-0" />
          {requestDataDetails.outputAttachments}
        </div>
        <div className="flex flex-wrap gap-2">
          {attachments.map((href, index) => {
            const finalHref =
              href.startsWith("/api/") || href.startsWith("/files/")
                ? `${BASE_BACKEND_API}${href}`
                : href;
            return (
              <Button
                key={`${href}-${index}`}
                as="a"
                href={finalHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="bordered"
                color="primary"
                size="sm"
              >
                {downloadLabel} {attachments.length > 1 ? index + 1 : ""}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
