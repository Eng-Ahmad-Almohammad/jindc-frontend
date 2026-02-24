/**
 * Builds year options centered on the given year (center ± 5).
 */
export function getYearOptions(
  centerYear: number,
): { id: string; label: string }[] {
  const start = centerYear - 5;
  const end = centerYear + 5;
  const options: { id: string; label: string }[] = [];
  for (let y = start; y <= end; y++) {
    options.push({ id: String(y), label: String(y) });
  }
  return options;
}
