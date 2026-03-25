import {
  type CalendarDate,
  type DateValue,
  getLocalTimeZone,
  parseDate,
  today,
} from "@internationalized/date";

/**
 * Parses an ISO date string (YYYY-MM-DD or full ISO) to DateValue for DatePicker constraints.
 * Returns undefined if parsing fails.
 */
export function parseDateValueFromString(
  dateStr: string | undefined,
): DateValue | undefined {
  if (!dateStr) return undefined;
  try {
    const normalized = String(dateStr).slice(0, 10);
    return parseDate(normalized);
  } catch {
    return undefined;
  }
}

/**
 * Returns date constraints for birthdate where user must be at least minAge years old.
 * Use minValue/maxValue to disable invalid dates in DatePicker, and defaultDate for form default.
 * @param minAge - Minimum age required (default 18)
 * @returns Object with maxValue (latest allowed birthdate), minValue (oldest allowed), defaultDate, and defaultDateStr (ISO string for forms)
 */
export function getBirthdateConstraintsForMinAge(
  minAge = 18,
): {
  minValue: CalendarDate;
  maxValue: CalendarDate;
  defaultDate: CalendarDate;
  defaultDateStr: string;
} {
  const todayDate = today(getLocalTimeZone());
  const maxValue = todayDate.subtract({ years: minAge });
  const minValue = todayDate.subtract({ years: 120 });
  return {
    minValue,
    maxValue,
    defaultDate: maxValue,
    defaultDateStr: maxValue.toString(),
  };
}

/**
 * Builds year options centered on the given year (center ± 5), capped at maxYear
 * (defaults to the current calendar year so future years are not selectable).
 */
export function getYearOptions(
  centerYear: number,
  maxYear: number = new Date().getFullYear(),
): { id: string; label: string }[] {
  const start = centerYear - 5;
  const end = Math.min(centerYear + 5, maxYear);
  const safeStart = Math.min(start, end);
  const options: { id: string; label: string }[] = [];
  for (let y = safeStart; y <= end; y++) {
    options.push({ id: String(y), label: String(y) });
  }
  return options;
}
