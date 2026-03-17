import type { Control, FieldValues, Path } from "react-hook-form";

export type OutputContentProps<TFieldValues extends FieldValues = FieldValues> = {
  canSubmitOutput?: boolean;
  control?: Control<TFieldValues>;
  outputTextName?: Path<TFieldValues>;
  outputAttachmentsName?: Path<TFieldValues>;
  outputTextLabel: string;
  outputAttachmentsLabel: string;
  uploaderLocales?: Record<string, string>;
};

