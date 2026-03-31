export type {
  MetadataFormInput,
  MetadataFormValues,
  MetadataTermEntry,
} from "@/schemas/folder-metadata-form-schema";

export type FolderMetadataFormLocale = {
  basicInfo?: string;
  entitiesAndSources?: string;
  technicalAndMethodological?: string;
  relatedConceptsTerms?: string;
  termName?: string;
  termDefinition?: string;
  addTerm?: string;
  removeTerm?: string;
  name?: string;
  definition?: string;
  topic?: string;
  collectingEntity?: string;
  calculatingEntity?: string;
  publishingEntity?: string;
  dataSourceName?: string;
  dataSourceType?: string;
  keywordsAr?: string;
  keywordsEn?: string;
  keywordMaxWordsError?: string;
  keywordWordsLabel?: string;
  objectives?: string;
  characteristics?: string;
  methodologyName?: string;
  calculationMethod?: string;
  periodicity?: string;
  baseYear?: string;
  classificationsUsed?: string;
  contactPerson?: string;
  marginOfError?: string;
  additionalNotes?: string;
  placeholders?: {
    nameAr?: string;
    termNameAr?: string;
    termNameEn?: string;
    definitionAr?: string;
    topicAr?: string;
    objectivesAr?: string;
    periodicityAr?: string;
    baseYearAr?: string;
    classificationsUsedAr?: string;
    contactPersonAr?: string;
    marginOfErrorAr?: string;
    additionalNotesAr?: string;
    characteristicsAr?: string;
    methodologyNameAr?: string;
    calculationMethodAr?: string;
    collectingEntityAr?: string;
    calculatingEntityAr?: string;
    publishingEntityAr?: string;
    dataSourceNameAr?: string;
    dataSourceTypeAr?: string;
    nameEn?: string;
    definitionEn?: string;
    topicEn?: string;
    collectingEntityEn?: string;
    calculatingEntityEn?: string;
    publishingEntityEn?: string;
    dataSourceNameEn?: string;
    dataSourceTypeEn?: string;
    keywordsAr?: string;
    keywordsEn?: string;
    objectivesEn?: string;
    characteristicsEn?: string;
    methodologyNameEn?: string;
    calculationMethodEn?: string;
    periodicityEn?: string;
    baseYearEn?: string;
    classificationsUsedEn?: string;
    contactPersonEn?: string;
    marginOfErrorEn?: string;
    additionalNotesEn?: string;
  };
  options?: {
    periodicity?: {
      annual: string;
      quarterly: string;
      monthly: string;
    };
  };
};

