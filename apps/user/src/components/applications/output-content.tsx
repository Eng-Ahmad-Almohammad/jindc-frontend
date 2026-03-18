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
  outputTextLabel,
  outputAttachmentsLabel,
  uploaderLocales,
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
      outputTextLabel={outputTextLabel}
      outputAttachmentsLabel={outputAttachmentsLabel}
      uploaderLocales={uploaderLocales}
    />
  );
}
