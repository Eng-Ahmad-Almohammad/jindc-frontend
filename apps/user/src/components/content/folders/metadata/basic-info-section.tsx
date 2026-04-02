"use client";

import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
} from "@/types/folder-metadata";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { Control } from "react-hook-form";

export function BasicInfoSection({
  control,
  folderMetadataForm,
  isDisabled = false,
}: {
  control: Control<MetadataFormInput>;
  folderMetadataForm?: FolderMetadataFormLocale;
  isDisabled?: boolean;
}) {
  const { locale } = useI18n(); // Get the current locale
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b-1 border-default-200 pb-2">
        <h3 className="text-lg font-bold">
          {folderMetadataForm?.basicInfo ?? "Basic information"}
        </h3>
        <p className="text-sm text-gray-500">
          {" "}
          {locale.user.datasets.folderMetadataForm.required}
        </p>
      </div>

      <MultilingualInput
        control={control}
        nameAr="name_ar"
        nameEn="name_en"
        isRequiredAr
        isRequiredEn
        withCounter
        label={folderMetadataForm?.name ?? "Table name"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{ maxLength: 500, isDisabled }}
        inputPropsAr={{
          placeholder: folderMetadataForm?.placeholders?.nameAr ?? "",
        }}
        inputPropsEn={{
          placeholder: folderMetadataForm?.placeholders?.nameEn ?? "",
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="definition_ar"
        nameEn="definition_en"
        withCounter
        label={folderMetadataForm?.definition ?? "Table definition"}
        inputType="textarea"
        containerClassName="flex flex-col gap-4"
        textareaProps={{ minRows: 4, maxLength: 500, isDisabled }}
        textareaPropsAr={{
          placeholder: folderMetadataForm?.placeholders?.definitionAr ?? "",
        }}
        textareaPropsEn={{
          placeholder: folderMetadataForm?.placeholders?.definitionEn ?? "",
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="topic_name_ar"
        nameEn="topic_name_en"
        isRequiredAr
        isRequiredEn
        withCounter
        label={folderMetadataForm?.topic ?? "Topic name"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{ maxLength: 500, isDisabled }}
        inputPropsAr={{
          placeholder: folderMetadataForm?.placeholders?.topicAr ?? "",
        }}
        inputPropsEn={{
          placeholder: folderMetadataForm?.placeholders?.topicEn ?? "",
        }}
      />
    </section>
  );
}
