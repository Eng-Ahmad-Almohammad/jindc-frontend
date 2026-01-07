import {
  Dashboard,
  Dataset,
  Folder,
  Governorate,
  KPI,
  Section,
  Topic,
  TopicTrendChartType,
} from "@workspace/types";

export type SearchObjectSource =
  | "content_nodes"
  | "datasets"
  | "dashboards"
  | "kpis"
  | "kpi_with_trends"
  | "governorates"
  | "regions"
  | "districts";

export type SearchObjectType =
  | "topic"
  | "section"
  | "folder"
  | "dataset"
  | "mainpage"
  | "kpi"
  | "kpi_with_trends"
  | "governorate"
  | "region"
  | "district";

export type SearchObject = Topic &
  Section &
  Folder &
  KPI &
  Dashboard &
  Dataset &
  TopicTrendChartType & {
    type?: SearchObjectType;
    source: SearchObjectSource;
    parent?: Topic | null;
    rank?: number;
    governorates?: Governorate[];
    cached_value?: number;
    cached_year?: string;
    cached_trend_points?: Array<{
      date?: string;
      value?: string;
    }>;
    cached_trend_color?: string;
  };

export type SearchCategory =
  | "all"
  | "content_nodes"
  | "datasets"
  | "dashboards"
  | "kpis"
  | "kpi_with_trends"
  | "governorates"
  | "regions"
  | "districts";
