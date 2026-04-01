import { Locale } from "@workspace/i18n";
import { textFieldSchema } from "@workspace/schemas";
import * as z from "zod";

const optionalText = (locale: Locale, maxLength: number) =>
  textFieldSchema({
    locale,
    minLength: 1,
    maxLength,
    isOptional: true,
  });

const metadataTermEntrySchema = (locale: Locale) =>
  z.object({
    termNameAr: optionalText(locale, 499),
    termNameEn: optionalText(locale, 499),
    definitionAr: optionalText(locale, 499),
    definitionEn: optionalText(locale, 499),
  });

export const folderMetadataFormSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    name_en: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    definition_ar: optionalText(locale, 499),
    definition_en: optionalText(locale, 499),
    topic_name_ar: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    topic_name_en: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    collecting_entity_ar: optionalText(locale, 499),
    collecting_entity_en: optionalText(locale, 499),
    calculating_entity_ar: optionalText(locale, 499),
    calculating_entity_en: optionalText(locale, 499),
    publishing_entity_ar: optionalText(locale, 499),
    publishing_entity_en: optionalText(locale, 499),
    data_source_name_ar: optionalText(locale, 499),
    data_source_name_en: optionalText(locale, 499),
    data_source_type_ar: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    data_source_type_en: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    keywords_ar: z.array(z.string().max(7)),
    keywords_en: z.array(z.string().max(7)),
    objectives_ar: optionalText(locale, 499),
    objectives_en: optionalText(locale, 499),
    characteristics_ar: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    characteristics_en: textFieldSchema({ locale, minLength: 1, maxLength: 499 }),
    methodology_name_ar: optionalText(locale, 499),
    methodology_name_en: optionalText(locale, 499),
    calculation_method_ar: optionalText(locale, 499),
    calculation_method_en: optionalText(locale, 499),
    periodicity_ar: optionalText(locale, 499),
    periodicity_en: optionalText(locale, 499),
    base_year_ar: optionalText(locale, 499),
    base_year_en: optionalText(locale, 499),
    classifications_used_ar: optionalText(locale, 499),
    classifications_used_en: optionalText(locale, 499),
    contact_person_ar: optionalText(locale, 499),
    contact_person_en: optionalText(locale, 499),
    margin_of_error_ar: optionalText(locale, 499),
    margin_of_error_en: optionalText(locale, 499),
    notes_ar: optionalText(locale, 499),
    notes_en: optionalText(locale, 499),
    terms: z.array(metadataTermEntrySchema(locale)),
    metadata: z.array(z.unknown()),
  });

export type FolderMetadataFormSchema = ReturnType<
  typeof folderMetadataFormSchema
>;

/** Values after successful validation / submit */
export type MetadataFormValues = z.output<FolderMetadataFormSchema>;

/** Form state shape (matches zod resolver input) */
export type MetadataFormInput = z.input<FolderMetadataFormSchema>;

export type MetadataTermEntry = z.output<
  ReturnType<typeof metadataTermEntrySchema>
>;
