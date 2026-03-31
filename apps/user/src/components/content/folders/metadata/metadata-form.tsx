"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  BasicInfoSection,
  EntitiesAndSourcesSection,
  RelatedConceptsTermsSection,
  TechnicalAndMethodologicalSection,
} from "@/components";
import { folderMetadataFormSchema } from "@/schemas/folder-metadata-form-schema";
import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
  MetadataFormValues,
} from "@/types/folder-metadata";

export function MetadataForm() {
  const { locale } = useI18n();
  const folderMetadataForm = (
    locale.user.datasets as {
      folderMetadataForm?: FolderMetadataFormLocale;
    }
  ).folderMetadataForm;

  const schema = useMemo(
    () => folderMetadataFormSchema({ locale }),
    [locale],
  );

  const { control, handleSubmit } = useForm<
    MetadataFormInput,
    unknown,
    MetadataFormValues
  >({
    resolver: zodResolver(schema),
    defaultValues: {
      name_ar: "",
      name_en: "",
      definition_ar: "",
      definition_en: "",
      topic_name_ar: "",
      topic_name_en: "",
      collecting_entity_ar: "",
      collecting_entity_en: "",
      calculating_entity_ar: "",
      calculating_entity_en: "",
      publishing_entity_ar: "",
      publishing_entity_en: "",
      data_source_name_ar: "",
      data_source_name_en: "",
      data_source_type_ar: "",
      data_source_type_en: "",
      keywords_ar: [],
      keywords_en: [],
      objectives_ar: "",
      objectives_en: "",
      characteristics_ar: "",
      characteristics_en: "",
      methodology_name_ar: "",
      methodology_name_en: "",
      calculation_method_ar: "",
      calculation_method_en: "",
      periodicity_ar: "",
      periodicity_en: "",
      base_year_ar: "",
      base_year_en: "",
      classifications_used_ar: "",
      classifications_used_en: "",
      contact_person_ar: "",
      contact_person_en: "",
      margin_of_error_ar: "",
      margin_of_error_en: "",
      notes_ar: "",
      notes_en: "",
      terms: [
        {
          termNameAr: "",
          termNameEn: "",
          definitionAr: "",
          definitionEn: "",
        },
      ],
      metadata: [],
    },
  });
  const onSubmit = (data: MetadataFormValues) => {
    console.log(data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 p-5 bg-white rounded-2xl shadow-sm dark:bg-gray-8">
        <BasicInfoSection
          control={control}
          folderMetadataForm={folderMetadataForm}
        />
        <EntitiesAndSourcesSection
          control={control}
          folderMetadataForm={folderMetadataForm}
        />
        <TechnicalAndMethodologicalSection
          control={control}
          folderMetadataForm={folderMetadataForm}
        />
        <RelatedConceptsTermsSection
          control={control}
          folderMetadataForm={folderMetadataForm}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}