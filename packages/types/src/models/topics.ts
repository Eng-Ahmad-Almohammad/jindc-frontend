import { WorkflowStatus } from "@workspace/types";

import { Section } from "./sections";

export type Topic = {
  id?: string;
  icon?: string;
  type?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string | null;
  description_ar?: string | null;
  parent?: Topic;
  children_count?: number;
  kpi_count?: number;
  has_metadata?: boolean;
  created_at?: string;
  updated_at?: string;
  topic_metadata?: TopicMetadata;
  children_hierarchy?: Section[];
  sections?: Section[];
  metadata?: TopicMetadata;
  status?: WorkflowStatus;
  is_following?: boolean;
};

export type TopicMetadata = {
  id?: string;
  icon?: string;
  quality_standards_file?: string | null;
};

export type TopicFollow = {
  id: string;
  topic: Topic;
  created_at: string;
  status: WorkflowStatus;
};
