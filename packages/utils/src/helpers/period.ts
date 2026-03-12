import { getMonthName } from "./date";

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
  period: Exclude<string, undefined>,
  lang: "ar" | "en",
  {
    currentYear,
    currentQuarter,
  }: {
    currentYear?: string;
    currentQuarter?: string;
  } = {},
): string => {
  const now = new Date();

  if (period === "year") {
    const year = currentYear || now.getFullYear().toString();
    return lang === "ar" ? `سنة ${year}` : `year ${year}`;
  }

  if (period === "quarter") {
    const quarter = Number(currentQuarter) || Math.floor(now.getMonth() / 3) + 1;
    return lang === "ar"
      ? `الربع ${getArabicQuarterOrdinal(quarter)}`
      : `Q${quarter}`;
  }

  // month
  return getMonthName(now, lang);
};

export const getPreviousPeriod = (
  period: Exclude<string, undefined>,
  lang: "ar" | "en",
  {
    currentYear,
    currentQuarter,
  }: {
    currentYear?: string;
    currentQuarter?: string;
  } = {},
): string => {
  const now = new Date();

  if (period === "year") {
    const baseYear = Number(currentYear) || now.getFullYear();
    const year = (baseYear - 1).toString();
    return lang === "ar" ? `سنة ${year}` : `year ${year}`;
  }

  if (period === "quarter") {
    const currentQuarterValue =
      Number(currentQuarter) || Math.floor(now.getMonth() / 3) + 1;
    const previousQuarter =
      currentQuarterValue === 1 ? 4 : currentQuarterValue - 1;
    return lang === "ar"
      ? `الربع ${getArabicQuarterOrdinal(previousQuarter)}`
      : `Q${previousQuarter}`;
  }

  // month
  const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return getMonthName(previousMonth, lang);
};
