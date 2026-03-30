import { WorkflowStatus } from "@workspace/types";

import { Dashboard } from "./dashboards";
import { Folder } from "./folders";
import { Topic } from "./topics";

export type Section = {
  id?: string;
  icon?: string;
  type?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string;
  description_ar?: string;
  topic_metadata?: SectionMetadata;
  parent?: Topic;
  section_metadata?: SectionMetadata;
  metadata?: SectionMetadata;
  children_hierarchy?: Folder[];
  folders?: Folder[];
  dashboards?: Dashboard[];
  title_en?: string;
  title_ar?: string;
  status?: WorkflowStatus;
};

export type SectionMetadata = {
  id?: string;
  icon?: string;
  /** When set, this section is designated as a Ministry of Planning indicator section */
  section_role?: string;
  quality_standards_file?: string;
};
