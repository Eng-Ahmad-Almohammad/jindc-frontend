"use client";

import { useI18n } from "@workspace/i18n";
import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
} from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { Control } from "react-hook-form";

export function EntitiesAndSourcesSection({
  control,
  folderMetadataForm,
  isDisabled = false,
}: {
  control: Control<MetadataFormInput>;
  folderMetadataForm?: FolderMetadataFormLocale;
  isDisabled?: boolean;
}) {
  const { locale, lang } = useI18n();
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-default-200 pb-2">
        <h3 className="text-lg font-bold">
          {folderMetadataForm?.entitiesAndSources ?? "Entities and sources"}
        </h3>
        <p className="text-sm text-gray-500">
          {" "}
          {locale.user.datasets.folderMetadataForm.optional}
        </p>
      </div>

      <MultilingualInput
        control={control}
        nameAr="collecting_entity_ar"
        nameEn="collecting_entity_en"
        withCounter
        label={folderMetadataForm?.collectingEntity ?? "Data-collecting entity"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.collectingEntityAr ?? "")
              : (folderMetadataForm?.placeholders?.collectingEntityEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="calculating_entity_ar"
        nameEn="calculating_entity_en"
        withCounter
        label={
          folderMetadataForm?.calculatingEntity ??
          "Indicator-calculating entity"
        }
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.calculatingEntityAr ?? "")
              : (folderMetadataForm?.placeholders?.calculatingEntityEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="publishing_entity_ar"
        nameEn="publishing_entity_en"
        withCounter
        label={
          folderMetadataForm?.publishingEntity ?? "Indicator-publishing entity"
        }
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.publishingEntityAr ?? "")
              : (folderMetadataForm?.placeholders?.publishingEntityEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="data_source_name_ar"
        nameEn="data_source_name_en"
        withCounter
        label={folderMetadataForm?.dataSourceName ?? "Data source name"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.dataSourceNameAr ?? "")
              : (folderMetadataForm?.placeholders?.dataSourceNameEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="data_source_type_ar"
        nameEn="data_source_type_en"
        isRequiredAr
        isRequiredEn
        withCounter
        label={folderMetadataForm?.dataSourceType ?? "Data source type"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.dataSourceTypeAr ?? "")
              : (folderMetadataForm?.placeholders?.dataSourceTypeEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />
    </section>
  );
}
