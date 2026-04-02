"use client";

import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
} from "@/types/folder-metadata";
import { Chip, Input } from "@heroui/react";
import React, { useState } from "react";
import { Control, Path, useController } from "react-hook-form";

export function KeywordsInput({
  control,
  name,
  label,
  placeholder,
  maxCount = 7,
  isDisabled = false,
  folderMetadataForm,
}: {
  control: Control<MetadataFormInput>;
  name: string;
  label: string;
  placeholder?: string;
  maxCount?: number;
  isDisabled?: boolean;
  folderMetadataForm?: FolderMetadataFormLocale;
}) {
  const MAX_KEYWORD_WORDS = 7;
  const { field } = useController({
    control,
    name: name as Path<MetadataFormInput>,
  });
  const current: string[] = Array.isArray(field.value) ? field.value : [];

  const [draft, setDraft] = useState("");
  const [lengthError, setLengthError] = useState<string | null>(null);
  const countWords = (value: string) =>
    value.trim() ? value.trim().split(/\s+/).length : 0;
  const currentKeywordsWordCount = current.reduce(
    (total, keyword) => total + countWords(keyword),
    0,
  );
  const draftWordCount = countWords(draft);
  const totalWordCount = currentKeywordsWordCount + draftWordCount;
  const wordsLabel = folderMetadataForm?.keywordWordsLabel;
  const maxWordsErrorText =
    folderMetadataForm?.keywordMaxWordsError?.replace(
      "NUMBER",
      String(MAX_KEYWORD_WORDS),
    ) ?? `Keyword cannot exceed ${MAX_KEYWORD_WORDS} words`;

  const canAddMore = !isDisabled && current.length < maxCount;

  const addKeyword = () => {
    const next = draft.trim();
    if (!next) return;
    if (!canAddMore) return;
    if (currentKeywordsWordCount + countWords(next) > MAX_KEYWORD_WORDS) {
      setLengthError(maxWordsErrorText);
      return;
    }
    if (current.some((k) => k.toLowerCase() === next.toLowerCase())) return;

    field.onChange([...current, next]);
    setDraft("");
    setLengthError(null);
  };

  const removeKeyword = (keyword: string) => {
    if (isDisabled) return;
    field.onChange(current.filter((k) => k !== keyword));
  };

  return (
    <div className="flex flex-col gap-2">
      <Input
        labelPlacement="outside"
        variant="faded"
        radius="sm"
        label={label}
        value={draft}
        placeholder={placeholder}
        onValueChange={(value) => {
          setDraft(value);
          if (
            currentKeywordsWordCount + countWords(value) >
            MAX_KEYWORD_WORDS
          ) {
            setLengthError(maxWordsErrorText);
          } else if (lengthError) {
            setLengthError(null);
          }
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          addKeyword();
        }}
        description={`${totalWordCount} / ${MAX_KEYWORD_WORDS} ${wordsLabel}`}
        errorMessage={lengthError}
        isInvalid={Boolean(lengthError)}
        isDisabled={!canAddMore}
      />

      {current.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {current.map((k) => (
            <Chip
              key={k}
              onClose={isDisabled ? undefined : () => removeKeyword(k)}
              variant="flat"
              color="primary"
            >
              {k}
            </Chip>
          ))}
        </div>
      ) : null}
    </div>
  );
}
