import { normalizeApplicationContentTypeForLabels } from "@/constants";

export const CONTENT_TYPE_LABELS = {
  kpi: {
    name_en: "KPIs",
    name_ar: "المؤشرات",
  },
  kpiwithtrends: {
    name_en: "KPIs with Trends",
    name_ar: "المؤشرات مع رسم بياني",
  },
  dashboard: {
    name_en: "Dashboards",
    name_ar: "لوحات بيانات",
  },
  dataset: {
    name_en: "Datasets",
    name_ar: "الجداول الاحصائية",
  },
  topic: {
    name_en: "Topics",
    name_ar: "المواضيع الرئيسية",
  },
  folder: {
    name_en: "Folders",
    name_ar: "التصنيف",
  },
  section: {
    name_en: "Sections",
    name_ar: "المواضيع الفرعية",
  },
  researcherapplication: {
    name_en: "Services",
    name_ar: "الخدمات ",
  },
  requestdataapplication: {
    name_en: "Services",
    name_ar: "الخدمات",
  },
  externalentityexcelapplication: {
    name_en: "External Entity Excel",
    name_ar: "نماذج الجهات الخارجية",
  },
} as const;

export function getContentTypeObject(type: string) {
  const key = normalizeApplicationContentTypeForLabels(type);
  return (
    CONTENT_TYPE_LABELS[key as keyof typeof CONTENT_TYPE_LABELS] ?? {
      name_en: type,
      name_ar: type,
    }
  );
}
