import type { Note } from "@workspace/types";
import { format } from "date-fns";
import * as XLSX from "xlsx";

export type NotesExportHeaders = {
  id: string;
  category: string;
  sender: string;
  note: string;
  email: string;
  date: string;
  status: string;
  reply: string;
};

/**
 * Downloads an .xlsx file with the same columns as the notes table (current page data).
 */
export function exportNotesToExcel({
  notes,
  headers,
  getStatusLabel,
  fileNamePrefix = "notes",
}: {
  notes: Note[];
  headers: NotesExportHeaders;
  getStatusLabel: (status: string) => string;
  fileNamePrefix?: string;
}) {
  if (notes.length === 0) return;

  const rows = notes.map((note) => ({
    [headers.id]: note.reference_number,
    [headers.category]: note.category.name_ar,
    [headers.sender]: note.name,
    [headers.note]: note.subject,
    [headers.email]: note.email,
    [headers.date]: format(new Date(note.created_at), "yyyy-MM-dd"),
    [headers.status]: getStatusLabel(note.status),
    [headers.reply]: note.reply ?? "",
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Notes");
  const safePrefix = fileNamePrefix.replace(/[^a-zA-Z0-9-_]/g, "_");
  XLSX.writeFile(wb, `${safePrefix}-${format(new Date(), "yyyy-MM-dd")}.xlsx`);
}
