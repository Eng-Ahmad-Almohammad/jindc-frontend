"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { CustomTextarea } from "@workspace/ui";
import { fileNameFromApplicationDownloadPath } from "@workspace/utils";
import { useI18n } from "@workspace/i18n";
import { Download ,Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  useController,
} from "react-hook-form";

export function OutputContentInner<TFieldValues extends FieldValues>({
  control,
  outputTextName,
  outputAttachmentsName,
  outputExistingAttachmentsName,
  outputTextLabel,
  outputAttachmentsLabel,
  uploaderLocales,
  existingOutput,
  canSubmitOutput,
  downloadLabel,
}: {
  control: Control<TFieldValues>;
  outputTextName: Path<TFieldValues>;
  outputAttachmentsName: Path<TFieldValues>;
  outputExistingAttachmentsName: Path<TFieldValues>;
  outputTextLabel: string;
  outputAttachmentsLabel: string;
  uploaderLocales?: Record<string, string>;
  existingOutput?: {
    output_text?: unknown;
    attachments?: unknown;
  } | null;
  canSubmitOutput?: boolean;
  downloadLabel: string;
}) {
  const { locale } = useI18n();
console.log('canSubmitOutput',canSubmitOutput);
  const existingOutputText = useMemo(() => {
    const text = existingOutput?.output_text;
    return typeof text === "string" ? text : "";
  }, [existingOutput]);

  type ParsedAttachment = {
    key: string;
    href: string;
    filename: string;
  };
  const parsedExistingAttachments = useMemo<ParsedAttachment[]>(() => {
    const raw = existingOutput?.attachments;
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
  }, [existingOutput]);

  const uploaderProps = useUploader({
    labelId: "request-data-output-attachments",
    fileTypes: ["pdf", "doc", "image"],
    isRequired: false,
    isMulti: true,
    maxCount: 5,
    locales: uploaderLocales,
  });

  const { field: attachmentsField } = useController({
    control,
    name: outputAttachmentsName,
  });

  const { field: existingAttachmentsField } = useController({
    control,
    name: outputExistingAttachmentsName,
  });

  const { field: outputTextField } = useController({
    control,
    name: outputTextName,
  });

  const [removedExistingAttachmentKeys, setRemovedExistingAttachmentKeys] =
    useState<string[]>([]);

  const existingAttachments = useMemo(() => {
    if (removedExistingAttachmentKeys.length === 0) {
      return parsedExistingAttachments;
    }

    return parsedExistingAttachments.filter(
      (a) => !removedExistingAttachmentKeys.includes(a.key),
    );
  }, [parsedExistingAttachments, removedExistingAttachmentKeys]);

  useEffect(() => {
    existingAttachmentsField.onChange(existingAttachments.map((a) => a.href));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existingAttachments]);

  useEffect(() => {
    const current =
      typeof outputTextField.value === "string"
        ? outputTextField.value
        : "";

    // Prefill only when there's nothing typed yet.
    if (existingOutputText.trim().length === 0) return;
    if (current.trim().length > 0) return;

    outputTextField.onChange(existingOutputText);
  }, [existingOutputText, outputTextField]);

  useEffect(() => {
    const files = uploaderProps.files?.map((f) => f.file).filter(Boolean) ?? [];
    attachmentsField.onChange(files);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploaderProps.files]);

  return (
    <div className="flex flex-col gap-4">
      <CustomTextarea
        control={control}
        name={outputTextName}
        label={outputTextLabel}
        minRows={4}
      />

      <div className="flex flex-col gap-2">
        <p className="text-sm pb-[8px]">{outputAttachmentsLabel}</p>

        {existingAttachments.length > 0 ? (
          <div className="flex flex-col gap-2">
            {existingAttachments.map((attachment, index) => (
              <div
                key={attachment.key}
                className="flex flex-col gap-2 rounded-xl border border-default-200 bg-content1/60 p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex min-w-0 flex-1 items-center">
                  <span className="truncate text-sm font-medium text-foreground">
                    {attachment.filename || `File ${index + 1}`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    as="a"
                    href={
                      attachment.href.startsWith("/api/") ||
                      attachment.href.startsWith("/files/")
                        ? `${BASE_BACKEND_API}${attachment.href}`
                        : attachment.href
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    startContent={<Download className="size-4" />}
                  >
                    {downloadLabel}
                  </Button>

                  {canSubmitOutput ? (
                    <Button
                    // size="md"
                      color="danger"
                      variant="ghost"
                      startContent={<Trash2 className="size-4" />}
                      onPress={() => {
                        setRemovedExistingAttachmentKeys((prev) =>
                          prev.includes(attachment.key)
                            ? prev
                            : [...prev, attachment.key],
                        );
                      }}
                    >
                      {locale.common.global.buttons.delete}
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        <Uploader {...uploaderProps} hideErrorMessage />
      </div>
    </div>
  );
}
