import { Lang } from "@workspace/i18n";
import { RefreshPeriod } from "@workspace/types";

const getArabicQuarterOrdinal = (quarter: number): string => {
  const arabicOrdinals: Record<number, string> = {
    1: "الأول",
    2: "الثاني",
    3: "الثالث",
    4: "الرابع",
  };
  return arabicOrdinals[quarter] || quarter.toString();
};

export const getCurrentPeriod = (
  period: Exclude<RefreshPeriod, undefined>,
  lang: Lang,
): string => {
  const now = new Date();
  const locale = lang === "ar" ? "ar-EG" : "en-US";

  if (period === "year") {
    const year = now.getFullYear().toString();
    return lang === "ar" ? `سنة ${year}` : `year ${year}`;
  }

  if (period === "quarter") {
    const quarter = Math.floor(now.getMonth() / 3) + 1;
    const year = now.getFullYear();
    return lang === "ar"
      ? `سنة ${year} الربع ${getArabicQuarterOrdinal(quarter)}`
      : `year ${year} Q${quarter}`;
  }

  // month
  return now.toLocaleDateString(locale, { month: "long" });
};

export const getPreviousPeriod = (
  period: Exclude<RefreshPeriod, undefined>,
  lang: Lang,
): string => {
  const now = new Date();
  const locale = lang === "ar" ? "ar-EG" : "en-US";

  if (period === "year") {
    const year = (now.getFullYear() - 1).toString();
    return lang === "ar" ? `سنة ${year}` : `year ${year}`;
  }

  if (period === "quarter") {
    const currentQuarter = Math.floor(now.getMonth() / 3) + 1;
    const previousQuarter = currentQuarter === 1 ? 4 : currentQuarter - 1;
    const previousYear =
      currentQuarter === 1 ? now.getFullYear() - 1 : now.getFullYear();
    return lang === "ar"
      ? `سنة ${previousYear} الربع ${getArabicQuarterOrdinal(previousQuarter)}`
      : `year ${previousYear} Q${previousQuarter}`;
  }

  // month
  const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return previousMonth.toLocaleDateString(locale, { month: "long" });
};
