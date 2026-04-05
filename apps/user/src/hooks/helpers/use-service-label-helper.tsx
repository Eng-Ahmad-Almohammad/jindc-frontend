import { normalizeApplicationContentTypeForLabels } from "@/constants";

export const SERVICE_TYPE_LABELS = {
  researcherapplication: {
    name_en: "Researcher Application",
    name_ar: " تحويل حساب باحث",
  },
  requestdataapplication: {
    name_en: "Request Data Application",
    name_ar: "طلب بيانات إحصائية",
  },
  externalentityexcelapplication: {
    name_en: "External Entity Excel Application",
    name_ar: "نماذج الجهات الخارجية",
  },
} as const;

export function getServiceTypeObject(type: string) {
  const key = normalizeApplicationContentTypeForLabels(type);
  return (
    SERVICE_TYPE_LABELS[key as keyof typeof SERVICE_TYPE_LABELS] ?? {
      name_en: type,
      name_ar: type,
    }
  );
}
