import { Dataset, Section } from "@workspace/types";

export type Folder = {
  id: string;
  name_en: string;
  name_ar: string;
  datasets: Dataset[];
  description_en?: string | null;
  description_ar?: string | null;
  create_at: string;
  updated_at: string;
  topic_metadata?: FolderMetadata;
  parent?: Section;
};

export type FolderMetadata = {
  id?: string;
  icon?: string;
};
   
  
