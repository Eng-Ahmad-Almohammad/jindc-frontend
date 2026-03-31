import type {
  MetadataFormInput,
  MetadataFormValues,
} from "@/types/folder-metadata";
import type {
  CreateTableMetadataPayload,
  TableMetadata,
} from "@/types/table-metadata";

export const emptyTerm = {
  termNameAr: "",
  termNameEn: "",
  definitionAr: "",
  definitionEn: "",
};

export const emptyMetadataFormValues: MetadataFormInput = {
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
  terms: [],
  metadata: [],
};

export function toKeywordArray({ value }: { value?: string }) {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toKeywordString({ values }: { values?: string[] }) {
  if (!values?.length) {
    return "";
  }

  return values
    .map((item) => item.trim())
    .filter(Boolean)
    .join(", ");
}

export function mapTableMetadataToFormValues({
  metadata,
}: {
  metadata: TableMetadata;
}): MetadataFormInput {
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
      metadata.related_concepts?.length > 0
        ? metadata.related_concepts.map((concept) => ({
            termNameAr: concept.term_ar || "",
            termNameEn: concept.term_en || "",
            definitionAr: concept.definition_ar || "",
            definitionEn: concept.definition_en || "",
          }))
        : [],
    metadata: [],
  };
}

export function mapMetadataFormValuesToCreatePayload({
  values,
  folderId,
}: {
  values: MetadataFormValues;
  folderId: string;
}): CreateTableMetadataPayload {
  return {
    table_name_ar: values.name_ar,
    table_name_en: values.name_en,
    table_definition_ar: values.definition_ar,
    table_definition_en: values.definition_en,
    data_collecting_org_ar: values.collecting_entity_ar,
    data_collecting_org_en: values.collecting_entity_en,
    indicator_calculating_org_ar: values.calculating_entity_ar,
    indicator_calculating_org_en: values.calculating_entity_en,
    indicator_publishing_org_ar: values.publishing_entity_ar,
    indicator_publishing_org_en: values.publishing_entity_en,
    search_keywords_ar: toKeywordString({ values: values.keywords_ar }),
    search_keywords_en: toKeywordString({ values: values.keywords_en }),
    table_objectives_ar: values.objectives_ar,
    table_objectives_en: values.objectives_en,
    table_properties_ar: values.characteristics_ar,
    table_properties_en: values.characteristics_en,
    methodology_name_ar: values.methodology_name_ar,
    methodology_name_en: values.methodology_name_en,
    indicator_calculation_method_ar: values.calculation_method_ar,
    indicator_calculation_method_en: values.calculation_method_en,
    periodicity_ar: values.periodicity_ar,
    periodicity_en: values.periodicity_en,
    data_source_type_ar: values.data_source_type_ar,
    data_source_type_en: values.data_source_type_en,
    data_source_name_ar: values.data_source_name_ar,
    data_source_name_en: values.data_source_name_en,
    subject_name_ar: values.topic_name_ar,
    subject_name_en: values.topic_name_en,
    base_year_ar: values.base_year_ar,
    base_year_en: values.base_year_en,
    classifications_used_ar: values.classifications_used_ar,
    classifications_used_en: values.classifications_used_en,
    contact_person_ar: values.contact_person_ar,
    contact_person_en: values.contact_person_en,
    margin_of_error_ar: values.margin_of_error_ar,
    margin_of_error_en: values.margin_of_error_en,
    notes_ar: values.notes_ar,
    notes_en: values.notes_en,
    folder: folderId,
    related_concepts: values.terms.map((term, index) => ({
      term_ar: term.termNameAr || "",
      definition_ar: term.definitionAr || "",
      term_en: term.termNameEn || "",
      definition_en: term.definitionEn || "",
      sort_order: index,
    })),
  };
}
