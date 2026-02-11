export const normalizeDate = (date: string | Date): string => {
  if (typeof date === "string") return date.slice(0, 10);

  const d = new Date(date);
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
};
