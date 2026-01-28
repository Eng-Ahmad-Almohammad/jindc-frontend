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
