export type TopicTreeFolder = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  metadata?: null;
};

export type TopicTreeSection = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  metadata?: null;
  folders?: TopicTreeFolder[];
  dashboards?: [];
};

export type TopicTreeMetadata = {
  id?: string;
  icon?: string;
  logo?: string;
  banner?: string;
  quality_standards_file?: null;
};

export type TopicTreeBranch = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  sections?: TopicTreeSection[];
  metadata?: TopicTreeMetadata;
  dashboards?: [];
};

export type Topic = {
  id: string;
  type: string;
  name_en: string;
  name_ar: string;
  description_en?: string | null;
  description_ar?: string | null;
  parent: null;
  children_count: number;
  kpi_count: number;
  has_metadata: boolean;
  created_at: string;
  updated_at: string;
};

export type TopicSection = {
  id: string;
  name_en: string;
  name_ar: string;
  description_en?: string | null;
  description_ar?: string | null;
  create_at: string;
  updated_at: string;
};

export type SectionFolder = {
  id: string;
  name_en: string;
  name_ar: string;
  description_en?: string | null;
  description_ar?: string | null;
  create_at: string;
  updated_at: string;
};
