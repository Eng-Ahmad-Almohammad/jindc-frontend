"use client";

import type { OutputContentProps } from "@/types/output-content";
import { OutputContentInner } from "@/components/applications/output-content-inner";
import React from "react";
import {
  type FieldValues,
} from "react-hook-form";

export function OutputContent<TFieldValues extends FieldValues = FieldValues>({
  canSubmitOutput,
  control,
  outputTextName,
  outputAttachmentsName,
  outputExistingAttachmentsName,
  outputTextLabel,
  outputAttachmentsLabel,
  uploaderLocales,
  existingOutput,
  downloadLabel,
}: OutputContentProps<TFieldValues>) {
  if (
    !canSubmitOutput ||
    !control ||
    !outputTextName ||
    !outputAttachmentsName
  ) {
    return null;
  }
  return (
    <OutputContentInner
      control={control}
      outputTextName={outputTextName}
      outputAttachmentsName={outputAttachmentsName}
      outputExistingAttachmentsName={
        outputExistingAttachmentsName ?? ("output_existing_attachments" as never)
      }
      outputTextLabel={outputTextLabel}
      outputAttachmentsLabel={outputAttachmentsLabel}
      uploaderLocales={uploaderLocales}
      existingOutput={existingOutput}
      canSubmitOutput={canSubmitOutput}
      downloadLabel={downloadLabel}
    />
  );
}
