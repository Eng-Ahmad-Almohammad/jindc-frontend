/**
 * Converts a CalendarDate-like object to ISO string format (YYYY-MM-DD) for API
 * @param date - Date object with year, month, and day properties (from DatePicker)
 * @param addDay - If true, adds one day to the date (useful for toDate ranges)
 * @returns ISO formatted date string (YYYY-MM-DD) or undefined
 */
export function formatDateForAPI(
  date: { year: number; month: number; day: number } | null | undefined,
  addDay: boolean = false
): string | undefined {
  if (!date) return undefined;
  
  let year = date.year;
  let month = date.month;
  let day = date.day;
  
  // Add one day if requested (for toDate)
  if (addDay) {
    day = day + 1;
    // Handle month/year overflow
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) {
      day = 1;
      month = month + 1;
      if (month > 12) {
        month = 1;
        year = year + 1;
      }
    }
  }
  
  const yearStr = String(year).padStart(4, '0');
  const monthStr = String(month).padStart(2, '0');
  const dayStr = String(day).padStart(2, '0');
  return `${yearStr}-${monthStr}-${dayStr}`;
}

/**
 * Traditional Arabic month names mapping (month index 0-11)
 */
const ARABIC_MONTHS: Record<number, string> = {
  0: "كانون الثاني", // January
  1: "شباط", // February
  2: "آذار", // March
  3: "نيسان", // April
  4: "أيار", // May
  5: "حزيران", // June
  6: "تموز", // July
  7: "آب", // August
  8: "أيلول", // September
  9: "تشرين الأول", // October
  10: "تشرين الثاني", // November
  11: "كانون الأول", // December
};

/**
 * Traditional Arabic month abbreviations mapping (month index 0-11)
 */
const ARABIC_MONTHS_SHORT: Record<number, string> = {
  0: "كانون الثاني",
  1: "شباط",
  2: "آذار",
  3: "نيسان",
  4: "أيار",
  5: "حزيران",
  6: "تموز",
  7: "آب",
  8: "أيلول",
  9: "تشرين الأول",
  10: "تشرين الثاني",
  11: "كانون الأول",
};

/**
 * Gets the Arabic month name for a given date
 * @param date - Date object
 * @param lang - Language code ("ar" or "en")
 * @returns Month name in the specified language
 */
export function getMonthName(date: Date, lang: "ar" | "en"): string {
  if (lang === "ar") {
    return ARABIC_MONTHS[date.getMonth()] || "";
  }
  return date.toLocaleDateString("en-US", { month: "long" });
}

/**
 * Gets the Arabic month abbreviation for a given date
 * @param date - Date object
 * @param lang - Language code ("ar" or "en")
 * @returns Month abbreviation in the specified language
 */
export function getMonthAbbr(date: Date, lang: "ar" | "en"): string {
  if (lang === "ar") {
    return ARABIC_MONTHS_SHORT[date.getMonth()] || "";
  }
  return date.toLocaleDateString("en-US", { month: "short" });
}

/**
 * Formats a date with traditional Arabic month names
 * @param date - Date object
 * @param lang - Language code ("ar" or "en")
 * @returns Formatted date string
 */
export function formatDateWithArabicMonths(
  date: Date,
  lang: "ar" | "en"
): string {
  if (lang === "ar") {
    const day = date.getDate();
    const month = ARABIC_MONTHS[date.getMonth()] || "";
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Formats a date with weekday and traditional Arabic month names
 * @param date - Date object
 * @param lang - Language code ("ar" or "en")
 * @returns Formatted date string with weekday
 */
export function formatDateWithWeekdayAndArabicMonths(
  date: Date,
  lang: "ar" | "en"
): string {
  if (lang === "ar") {
    const weekday = date.toLocaleDateString("ar-EG", { weekday: "long" });
    const day = date.getDate();
    const month = ARABIC_MONTHS[date.getMonth()] || "";
    const year = date.getFullYear();
    return `${weekday}، ${day} ${month} ${year}`;
  }
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
