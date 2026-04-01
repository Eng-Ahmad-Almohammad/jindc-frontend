import { MetadataFormInput, TableMetadata } from "@workspace/types";
import { emptyMetadataFormValues } from "../../hooks/helpers/metadata-form-defaults";

function toKeywordArray({ value }: { value?: string }) {
  if (!value) return [];

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function mapTableMetadataToFormValues({
  metadata,
}: {
  metadata?: TableMetadata | null;
}): MetadataFormInput {
  if (!metadata) {
    return emptyMetadataFormValues;
  }

  return {
    name_ar: metadata.table_name_ar || "",
    name_en: metadata.table_name_en || "",
    definition_ar: metadata.table_definition_ar || "",
    definition_en: metadata.table_definition_en || "",
    topic_name_ar: metadata.subject_name_ar || "",
    topic_name_en: metadata.subject_name_en || "",
    collecting_entity_ar: metadata.data_collecting_org_ar || "",
    collecting_entity_en: metadata.data_collecting_org_en || "",
    calculating_entity_ar: metadata.indicator_calculating_org_ar || "",
    calculating_entity_en: metadata.indicator_calculating_org_en || "",
    publishing_entity_ar: metadata.indicator_publishing_org_ar || "",
    publishing_entity_en: metadata.indicator_publishing_org_en || "",
    data_source_name_ar: metadata.data_source_name_ar || "",
    data_source_name_en: metadata.data_source_name_en || "",
    data_source_type_ar: metadata.data_source_type_ar || "",
    data_source_type_en: metadata.data_source_type_en || "",
    keywords_ar: toKeywordArray({ value: metadata.search_keywords_ar }),
    keywords_en: toKeywordArray({ value: metadata.search_keywords_en }),
    objectives_ar: metadata.table_objectives_ar || "",
    objectives_en: metadata.table_objectives_en || "",
    characteristics_ar: metadata.table_properties_ar || "",
    characteristics_en: metadata.table_properties_en || "",
    methodology_name_ar: metadata.methodology_name_ar || "",
    methodology_name_en: metadata.methodology_name_en || "",
    calculation_method_ar: metadata.indicator_calculation_method_ar || "",
    calculation_method_en: metadata.indicator_calculation_method_en || "",
    periodicity_ar: metadata.periodicity_ar || "",
    periodicity_en: metadata.periodicity_en || "",
    base_year_ar: metadata.base_year_ar || "",
    base_year_en: metadata.base_year_en || "",
    classifications_used_ar: metadata.classifications_used_ar || "",
    classifications_used_en: metadata.classifications_used_en || "",
    contact_person_ar: metadata.contact_person_ar || "",
    contact_person_en: metadata.contact_person_en || "",
    margin_of_error_ar: metadata.margin_of_error_ar || "",
    margin_of_error_en: metadata.margin_of_error_en || "",
    notes_ar: metadata.notes_ar || "",
    notes_en: metadata.notes_en || "",
    terms:
      metadata.related_concepts?.map((concept) => ({
        termNameAr: concept.term_ar || "",
        termNameEn: concept.term_en || "",
        definitionAr: concept.definition_ar || "",
        definitionEn: concept.definition_en || "",
      })) ?? [],
    metadata: [],
  };
}

