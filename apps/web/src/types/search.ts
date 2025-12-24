export interface SearchResultParent {
  id: string | number;
  type: string;
  title_en: string;
  title_ar: string;
  description_en?: string;
  description_ar?: string;
  parent: SearchResultParent | null;
}

export interface SearchResult {
  id: string | number;
  type: string;
  title_en: string;
  title_ar: string;
  description_en?: string;
  description_ar?: string;
  parent: SearchResultParent | null;
  rank: number | null;
  source: "content_nodes" | "datasets" | "dashboards";
  superset_dataset_id?: string;
  superset_dashboard_id?: string;
  embed_uuid?: string | null;
  is_published?: boolean;
}

export interface SearchResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: SearchResult[];
}

export interface SearchParams {
  q: string;
  limit?: number;
  offset?: number;
  providers?: string;
  type?: string;
  is_published?: string;
}
