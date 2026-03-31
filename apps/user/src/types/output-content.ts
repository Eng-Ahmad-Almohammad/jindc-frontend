import type { Control, FieldValues, Path } from "react-hook-form";

export type OutputContentProps<TFieldValues extends FieldValues = FieldValues> = {
  canSubmitOutput?: boolean;
  control?: Control<TFieldValues>;
  outputTextName?: Path<TFieldValues>;
  outputAttachmentsName?: Path<TFieldValues>;
  outputExistingAttachmentsName?: Path<TFieldValues>;
  outputTextLabel: string;
  outputAttachmentsLabel: string;
  uploaderLocales?: Record<string, string>;
  existingOutput?: {
    output_text?: unknown;
    attachments?: unknown;
  } | null;
  canSubmitDepartment?: boolean;
  downloadLabel: string;
};

