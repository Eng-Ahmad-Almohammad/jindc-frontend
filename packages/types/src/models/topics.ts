import { Section } from "./sections";

export type Topic = {
  id?: string;
  type?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string | null;
  description_ar?: string | null;
  parent?: string;
  children_count?: number;
  kpi_count?: number;
  has_metadata?: boolean;
  created_at?: string;
  updated_at?: string;
  topic_metadata?: TopicMetadata;
  children_hierarchy?: Section[];
  metadata?: TopicMetadata;
};

export type TopicMetadata = {
  id?: string;
  icon?: string;
  logo?: string | null;
  banner?: string | null;
  quality_standards_file?: string | null;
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
