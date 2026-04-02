"use client";

import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
  MetadataFormValues,
} from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import { Plus, Trash2 } from "lucide-react";
import React from "react";
import { Control, useFieldArray } from "react-hook-form";

export function RelatedConceptsTermsSection({
  control,
  folderMetadataForm,
  isDisabled = false,
}: {
  control: Control<MetadataFormInput, unknown, MetadataFormValues>;
  folderMetadataForm?: FolderMetadataFormLocale;
  isDisabled?: boolean;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "terms",
  });

  const { lang, locale } = useI18n();
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-default-200 pb-2">
        <div className="flex items-center gap-2 ">
          <h3 className="min-w-0 text-lg font-bold">
            {folderMetadataForm?.relatedConceptsTerms ??
              "Related concepts and terms"}
          </h3>
          <p className="text-sm text-gray-500">
            {" "}
            {locale.user.datasets.folderMetadataForm.optional}
          </p>
        </div>
        {!isDisabled && (
          <Button
            type="button"
            color="primary"
            variant="flat"
            size="sm"
            className="shrink-0"
            startContent={<Plus className="size-4" />}
            onPress={() =>
              append({
                termNameAr: "",
                termNameEn: "",
                definitionAr: "",
                definitionEn: "",
              })
            }
          >
            {folderMetadataForm?.addTerm ?? "Add term"}
          </Button>
        )}
      </div>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="flex flex-col gap-3 rounded-xl border border-default-200 bg-content1/40 p-4 dark:border-default-100/20"
        >
          <MultilingualInput
            control={control}
            nameAr={`terms.${index}.termNameAr`}
            nameEn={`terms.${index}.termNameEn`}
            withCounter
            label={folderMetadataForm?.termName ?? "Term name"}
            inputType="input"
            containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
            inputProps={{
              maxLength: 500,
              placeholder:
                lang === "ar"
                  ? (folderMetadataForm?.placeholders?.termNameAr ?? "")
                  : (folderMetadataForm?.placeholders?.termNameEn ?? ""),
              isDisabled,
            }}
          />

          <MultilingualInput
            control={control}
            nameAr={`terms.${index}.definitionAr`}
            nameEn={`terms.${index}.definitionEn`}
            withCounter
            label={folderMetadataForm?.termDefinition ?? "Definition"}
            inputType="textarea"
            containerClassName="flex flex-col gap-4"
            textareaProps={{ minRows: 3, maxLength: 500, isDisabled }}
            inputProps={{
              placeholder:
                lang === "ar"
                  ? (folderMetadataForm?.placeholders?.definitionAr ?? "")
                  : (folderMetadataForm?.placeholders?.definitionEn ?? ""),
            }}
          />

          {!isDisabled && (
            <div className="flex justify-end border-t border-default-200 pt-3 dark:border-default-100/20">
              <Button
                type="button"
                variant="flat"
                color="danger"
                size="sm"
                startContent={<Trash2 className="size-4" />}
                onPress={() => remove(index)}
              >
                {folderMetadataForm?.removeTerm ?? "Remove"}
              </Button>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
