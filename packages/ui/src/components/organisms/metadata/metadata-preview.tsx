"use client";

import { useI18n } from "@workspace/i18n";
import type { FolderMetadataFormLocale, MetadataFormInput } from "@workspace/types";
import React from "react";
import { MetadataFormSkeleton } from "./metadata-form-skeleton";
import { MetadataPreviewField } from "./metadata-preview-field";
import { MetadataPreviewSingleLanguageField } from "./metadata-preview-single-language-field";

function PreviewSectionHeader({
  title,
  badge,
  dir,
}: {
  title: string;
  badge: string;
  dir: "rtl" | "ltr";
}) {
  const lang = dir === "rtl" ? "ar" : "en";

  return (
    <div className="flex items-center gap-2 border-b border-default-200 pb-2" dir={dir}>
      <h3 className="text-lg font-bold" dir={dir} lang={lang}>
        {title}
      </h3>
      <p className="text-sm text-gray-500" dir={dir} lang={lang}>
        {badge}
      </p>
    </div>
  );
}

export function MetadataPreview({
  values,
  isLoading = false,
}: {
  values: MetadataFormInput;
  isLoading?: boolean;
}) {
  const { locale, lang, dir } = useI18n();
  const isAppArabic = lang === "ar";
  const folderMetadataForm = (
    locale.user.datasets as {
      folderMetadataForm?: FolderMetadataFormLocale;
    }
  ).folderMetadataForm;
  const { arabic: arLabel, english: enLabel } = locale.common.global.lang;
  const emptyLabel = locale.common.global.empty.content;

  if (isLoading) {
    return <MetadataFormSkeleton showSaveButton={false} />;
  }

  const f = folderMetadataForm;

  return (
    <div
      className="flex flex-col gap-6 rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-8"
      dir={dir}
    >
      <section className="flex flex-col gap-6">
        <PreviewSectionHeader
          title={f?.basicInfo ?? "Basic information"}
          badge={locale.user.datasets.folderMetadataForm.required}
          dir={dir}
        />
        <MetadataPreviewField
          title={f?.name ?? "Table name"}
          valueAr={values.name_ar}
          valueEn={values.name_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.definition ?? "Table definition"}
          valueAr={values.definition_ar}
          valueEn={values.definition_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
          stackLanguages
        />
        <MetadataPreviewField
          title={f?.topic ?? "Topic name"}
          valueAr={values.topic_name_ar}
          valueEn={values.topic_name_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
      </section>

      <section className="flex flex-col gap-6">
        <PreviewSectionHeader
          title={f?.entitiesAndSources ?? "Entities and sources"}
          badge={locale.user.datasets.folderMetadataForm.optional}
          dir={dir}
        />
        <MetadataPreviewField
          title={f?.collectingEntity ?? "Data-collecting entity"}
          valueAr={values.collecting_entity_ar}
          valueEn={values.collecting_entity_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.calculatingEntity ?? "Indicator-calculating entity"}
          valueAr={values.calculating_entity_ar}
          valueEn={values.calculating_entity_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.publishingEntity ?? "Indicator-publishing entity"}
          valueAr={values.publishing_entity_ar}
          valueEn={values.publishing_entity_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.dataSourceName ?? "Data source name"}
          valueAr={values.data_source_name_ar}
          valueEn={values.data_source_name_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.dataSourceType ?? "Data source type"}
          valueAr={values.data_source_type_ar}
          valueEn={values.data_source_type_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
      </section>

      <section className="flex flex-col gap-6">
        <PreviewSectionHeader
          title={
            f?.technicalAndMethodological ?? "Technical and methodological data"
          }
          badge={locale.user.datasets.folderMetadataForm.optional}
          dir={dir}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2" dir={dir}>
          <MetadataPreviewSingleLanguageField
            title={f?.keywordsAr ?? "Keywords (Arabic)"}
            value={values.keywords_ar}
            emptyLabel={emptyLabel}
            script="ar"
          />
          <MetadataPreviewSingleLanguageField
            title={f?.keywordsEn ?? "Keywords (English)"}
            value={values.keywords_en}
            emptyLabel={emptyLabel}
            script="en"
          />
        </div>
        <MetadataPreviewField
          title={f?.objectives ?? "Table objectives"}
          valueAr={values.objectives_ar}
          valueEn={values.objectives_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
          stackLanguages
        />
        <MetadataPreviewField
          title={f?.characteristics ?? "Table characteristics"}
          valueAr={values.characteristics_ar}
          valueEn={values.characteristics_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
          stackLanguages
        />
        <MetadataPreviewField
          title={f?.methodologyName ?? "Methodology name"}
          valueAr={values.methodology_name_ar}
          valueEn={values.methodology_name_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.calculationMethod ?? "Calculation method"}
          valueAr={values.calculation_method_ar}
          valueEn={values.calculation_method_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
          stackLanguages
        />
        <MetadataPreviewField
          title={f?.periodicity ?? "Periodicity"}
          valueAr={values.periodicity_ar}
          valueEn={values.periodicity_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.baseYear ?? "Base year"}
          valueAr={values.base_year_ar}
          valueEn={values.base_year_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.classificationsUsed ?? "Classifications used"}
          valueAr={values.classifications_used_ar}
          valueEn={values.classifications_used_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
          stackLanguages
        />
        <MetadataPreviewField
          title={f?.contactPerson ?? "Contact person"}
          valueAr={values.contact_person_ar}
          valueEn={values.contact_person_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.marginOfError ?? "Margin of error"}
          valueAr={values.margin_of_error_ar}
          valueEn={values.margin_of_error_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
        />
        <MetadataPreviewField
          title={f?.additionalNotes ?? "Additional notes"}
          valueAr={values.notes_ar}
          valueEn={values.notes_en}
          arColumnLabel={arLabel}
          enColumnLabel={enLabel}
          emptyLabel={emptyLabel}
          stackLanguages
        />
      </section>

      <section className="flex flex-col gap-6">
        <PreviewSectionHeader
          title={f?.relatedConceptsTerms ?? "Related concepts and terms"}
          badge={locale.user.datasets.folderMetadataForm.optional}
          dir={dir}
        />
        {(values.terms?.length ?? 0) === 0 ? (
          <p
            className="text-sm text-default-500"
            dir={isAppArabic ? "rtl" : "ltr"}
            lang={isAppArabic ? "ar" : "en"}
          >
            {emptyLabel}
          </p>
        ) : (
          values.terms.map((term, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 border-t border-default-200 pt-6 first:border-t-0 first:pt-0"
            >
              <MetadataPreviewField
                title={f?.termName ?? "Term name"}
                valueAr={term.termNameAr}
                valueEn={term.termNameEn}
                arColumnLabel={arLabel}
                enColumnLabel={enLabel}
                emptyLabel={emptyLabel}
              />
              <MetadataPreviewField
                title={f?.termDefinition ?? "Definition"}
                valueAr={term.definitionAr}
                valueEn={term.definitionEn}
                arColumnLabel={arLabel}
                enColumnLabel={enLabel}
                emptyLabel={emptyLabel}
                stackLanguages
              />
            </div>
          ))
        )}
      </section>
    </div>
  );
}
