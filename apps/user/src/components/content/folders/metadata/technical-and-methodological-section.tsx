"use client";

import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
} from "@/types/folder-metadata";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { Control } from "react-hook-form";

import { KeywordsInput } from "./keywords-input";

export function TechnicalAndMethodologicalSection({
  control,
  folderMetadataForm,
  isDisabled = false,
}: {
  control: Control<MetadataFormInput>;
  folderMetadataForm?: FolderMetadataFormLocale;
  isDisabled?: boolean;
}) {
  const { lang, locale } = useI18n();
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b-1 border-default-200 pb-2">
        <h3 className="text-lg font-bold">
          {folderMetadataForm?.technicalAndMethodological ??
            "Technical and methodological data"}
        </h3>
        <p className="text-sm text-gray-500">
          {" "}
          {locale.user.datasets.folderMetadataForm.optional}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <KeywordsInput
          control={control}
          name="keywords_ar"
          label={folderMetadataForm?.keywordsAr ?? "Keywords (Arabic)"}
          placeholder={folderMetadataForm?.placeholders?.keywordsAr ?? ""}
          maxCount={7}
          isDisabled={isDisabled}
          folderMetadataForm={folderMetadataForm}
        />
        <KeywordsInput
          control={control}
          name="keywords_en"
          label={folderMetadataForm?.keywordsEn ?? "Keywords (English)"}
          placeholder={folderMetadataForm?.placeholders?.keywordsEn ?? ""}
          maxCount={7}
          isDisabled={isDisabled}
          folderMetadataForm={folderMetadataForm}
        />
      </div>

      <MultilingualInput
        control={control}
        nameAr="objectives_ar"
        nameEn="objectives_en"
        withCounter
        label={folderMetadataForm?.objectives ?? "Table objectives"}
        inputType="textarea"
        containerClassName="flex flex-col gap-4"
        textareaProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.objectivesAr ?? "")
              : (folderMetadataForm?.placeholders?.objectivesEn ?? ""),
          minRows: 4,
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="characteristics_ar"
        nameEn="characteristics_en"
        isRequiredAr
        isRequiredEn
        withCounter
        label={folderMetadataForm?.characteristics ?? "Table characteristics"}
        inputType="textarea"
        containerClassName="flex flex-col gap-4"
        textareaProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.characteristicsAr ?? "")
              : (folderMetadataForm?.placeholders?.characteristicsEn ?? ""),
          minRows: 4,
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="methodology_name_ar"
        nameEn="methodology_name_en"
        withCounter
        label={folderMetadataForm?.methodologyName ?? "Methodology name"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.methodologyNameAr ?? "")
              : (folderMetadataForm?.placeholders?.methodologyNameEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="calculation_method_ar"
        nameEn="calculation_method_en"
        withCounter
        label={folderMetadataForm?.calculationMethod ?? "Calculation method"}
        inputType="textarea"
        containerClassName="flex flex-col gap-4"
        textareaProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.calculationMethodAr ?? "")
              : (folderMetadataForm?.placeholders?.calculationMethodEn ?? ""),
          minRows: 4,
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="periodicity_ar"
        nameEn="periodicity_en"
        withCounter
        label={folderMetadataForm?.periodicity ?? "Periodicity"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.periodicityAr ?? "")
              : (folderMetadataForm?.placeholders?.periodicityEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="base_year_ar"
        nameEn="base_year_en"
        withCounter
        label={folderMetadataForm?.baseYear ?? "Base year"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.baseYearAr ?? "")
              : (folderMetadataForm?.placeholders?.baseYearEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="classifications_used_ar"
        nameEn="classifications_used_en"
        withCounter
        label={
          folderMetadataForm?.classificationsUsed ?? "Classifications used"
        }
        inputType="textarea"
        containerClassName="flex flex-col gap-4"
        textareaProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.classificationsUsedAr ?? "")
              : (folderMetadataForm?.placeholders?.classificationsUsedEn ?? ""),
          minRows: 4,
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="contact_person_ar"
        nameEn="contact_person_en"
        withCounter
        label={folderMetadataForm?.contactPerson ?? "Contact person"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.contactPersonAr ?? "")
              : (folderMetadataForm?.placeholders?.contactPersonEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="margin_of_error_ar"
        nameEn="margin_of_error_en"
        withCounter
        label={folderMetadataForm?.marginOfError ?? "Margin of error"}
        inputType="input"
        containerClassName="grid grid-cols-1 gap-4 sm:grid-cols-2"
        inputProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.marginOfErrorAr ?? "")
              : (folderMetadataForm?.placeholders?.marginOfErrorEn ?? ""),
          maxLength: 500,
          isDisabled,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="notes_ar"
        nameEn="notes_en"
        withCounter
        label={folderMetadataForm?.additionalNotes ?? "Additional notes"}
        inputType="textarea"
        containerClassName="flex flex-col gap-4"
        textareaProps={{
          placeholder:
            lang === "ar"
              ? (folderMetadataForm?.placeholders?.additionalNotesAr ?? "")
              : (folderMetadataForm?.placeholders?.additionalNotesEn ?? ""),
          minRows: 4,
          maxLength: 500,
          isDisabled,
        }}
      />
    </section>
  );
}
