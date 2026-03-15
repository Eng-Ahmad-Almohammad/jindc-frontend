export const SERVICE_TYPE_LABELS = {
  researcherapplication: {
    name_en: "Researcher Application",
    name_ar: " تحويل حساب باحث",
  },
} as const;

export function getServiceTypeObject(type: string) {
  return (
    SERVICE_TYPE_LABELS[type as keyof typeof SERVICE_TYPE_LABELS] ?? {
      name_en: type,
      name_ar: type,
    }
  );
}
