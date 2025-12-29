export type Dataset = {
  id?: string;
  superset_dataset_id?: string;
  name_en?: string;
  name_ar?: string;
  is_published?: boolean;
  node?: string;
  node_hierarchy?: {
    id?: string;
    type?: "folder";
    title_en?: string;
    title_ar?: string;
    parent?: {
      id?: string;
      type?: "section";
      title_en?: string;
      title_ar?: string;
      parent?: null;
    };
  };
  selected_columns?: string[];
  created_at?: string;
  updated_at?: string;
};

export type AvailableDataset = {
  id?: string;
  table_name?: string;
};

export type DatasetDetails = {
  superset_id: number;
  columns: string[];
};
