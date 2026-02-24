import { Folder } from "@workspace/types";

export type Dataset = {
  id?: string;
  superset_dataset_id?: string;
  name_en?: string;
  name_ar?: string;
  is_published?: boolean;
  node?: string;
  node_hierarchy?: Folder;
  selected_columns?: DatasetColumn[];
  created_at?: string;
  updated_at?: string;
};

export type AvailableDataset = {
  id?: string;
  table_name?: string;
};

export type DatasetDetails = {
  superset_dataset_id: number;
  columns: string[];
};

export type DatasetColumn = {
  name: string;
  label: string;
};
