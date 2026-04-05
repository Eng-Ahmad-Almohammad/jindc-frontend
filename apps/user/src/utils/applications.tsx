import { Lang, localize } from "@workspace/i18n";
import type { ReviewPoolItem, ReviewPoolPlacement } from "@workspace/types";
import {
  BookOpen,
  ChartLine,
  Database,
  FileChartPie,
  Folder,
  LayoutDashboard,
  Pin,
  Hammer,
} from "lucide-react";
import React from "react";

const TAB_ICON_CLASS = "h-4 w-4";

const TYPE_ICON_CLASS =
  "size-5 h-10 w-10 p-2 flex items-center justify-center rounded-xl text-white shrink-0";

export function getApplicationTypeIcon(typeValue: string): React.ReactElement {
  switch (typeValue) {
    case "kpi":
      return <ChartLine className={TAB_ICON_CLASS} />;
    case "dashboard":
      return <LayoutDashboard className={TAB_ICON_CLASS} />;
    case "topic":
      return <BookOpen className={TAB_ICON_CLASS} />;
    case "section":
      return <Folder className={TAB_ICON_CLASS} />;
    case "dataset":
      return <Database className={TAB_ICON_CLASS} />;
    case "folder":
      return <Folder className={TAB_ICON_CLASS} />;
    case "kpiwithtrend":
    case "kpiwithtrends":
      return <FileChartPie className={TAB_ICON_CLASS} />;
    case "researcher_application":
    case "researcherapplication":
    case "request_data_application":
    case "requestdataapplication":
      return <Pin className={TAB_ICON_CLASS} />;
    case "external_entity_excel_application":
    case "externalentityexcelapplication":
      return <Hammer className={TAB_ICON_CLASS} />;
    default:
      return <Pin className={TAB_ICON_CLASS} />;
  }
}

export function getPoolItemTypeIcon(item: ReviewPoolItem): React.ReactElement {
  switch (item.content_type_display) {
    case "kpi":
    case "kpiwithtrends":
      return <ChartLine className={`${TYPE_ICON_CLASS} bg-primary`} />;
    case "dashboard":
    case "dataset":
      return <LayoutDashboard className={`${TYPE_ICON_CLASS} bg-orange-1`} />;
    case "topic":
      return <BookOpen className={`${TYPE_ICON_CLASS} bg-gray-1`} />;
    case "section":
    case "folder":
      return <Folder className={`${TYPE_ICON_CLASS} bg-green-1`} />;
    case "researcher_application":
    case "researcherapplication":
    case "request_data_application":
    case "requestdataapplication":
      return <Hammer className={`${TYPE_ICON_CLASS} bg-green-3`} />;

    default:
      return <ChartLine className={`${TYPE_ICON_CLASS} bg-green-3`} />;
  }
}

export function getPlacementDisplayLabel({
  placement,
  labels,
  lang,
  contentTypeDisplay,
}: {
  placement?: ReviewPoolPlacement;
  labels: {
    mainPage: string;
    governorate: string;
    mainTopic: string;
    section?: string;
  };
  lang: Lang;
  contentTypeDisplay?: string;
}): string {
  const rawPlacementType =
    placement?.place_info?.type ??
    placement?.place_type ??
    placement?.entity_type;

  const topicType = placement?.topic_info?.type;
  const effectiveType =
    topicType === "section" ? "section" : rawPlacementType;

  switch (effectiveType) {
    case "mainpage":
    case "main":
      if (contentTypeDisplay === "kpiwithtrends") {
     
        return `${labels.mainTopic} - ${labels.mainPage}`;
      }
      return labels.mainPage;
    case "govpage":
    case "gov":
    case "governorate":
      if (contentTypeDisplay === "kpiwithtrends") {
        return `${labels.governorate}-${localize({ object: placement?.place_info, key: "name", lang }) ?? "—"}`;
      }
      return labels.governorate;
  case "topic":
    return labels.mainTopic;
    case "section":
      return labels.section ?? "section";
    default:
    return effectiveType ?? "—";
  }
}

/** Object shape for localize name (content_name_* → name_*). */
export function reviewPoolItemToNameObject(item: ReviewPoolItem): {
  name_en: string;
  name_ar: string;
} {
  return {
    name_en: item.content_name_en ?? "",
    name_ar: item.content_name_ar ?? "",
  };
}
