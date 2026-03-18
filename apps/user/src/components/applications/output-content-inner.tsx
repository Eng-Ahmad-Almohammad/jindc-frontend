"use client";

import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { CustomTextarea } from "@workspace/ui";
import React, { useEffect } from "react";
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
  outputAttachmentsLabel,
  uploaderLocales,
}: {
  control: Control<TFieldValues>;
  outputTextName: Path<TFieldValues>;
  outputAttachmentsName: Path<TFieldValues>;
  outputTextLabel: string;
  outputAttachmentsLabel: string;
  uploaderLocales?: Record<string, string>;
}) {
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

  useEffect(() => {
    const files = uploaderProps.files?.map((f) => f.file).filter(Boolean) ?? [];
    attachmentsField.onChange(files);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploaderProps.files]);

  return (
    <div className="flex flex-col gap-4">
      <CustomTextarea control={control} name={outputTextName} minRows={4} />

      <div className="flex flex-col gap-2">
        <p className="text-sm pb-[8px]">{outputAttachmentsLabel}</p>
        <Uploader {...uploaderProps} hideErrorMessage />
      </div>
    </div>
  );
}

