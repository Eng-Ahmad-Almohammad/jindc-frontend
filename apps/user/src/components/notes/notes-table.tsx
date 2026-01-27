"use client";

import { ExpendCell } from "@/components";
import {
  Chip,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Note } from "@workspace/types";
import { PaginationComponent } from "@workspace/ui";
import { format } from "date-fns";
import React, { Fragment, useMemo, useState } from "react";

export function NotesTable({
  notes,
  count,
  page,
  onPageChange,
}: {
  notes: Note[];
  count: number;
  page: number;
  onPageChange: (page: number) => void;
}) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [replies] = useState<Record<number, string>>({});
  const { locale } = useI18n();

  const { recordsPerPage } = useMemo(() => {
    const recordsPerPage = paginationLimit.notes;
    const totalPages = Math.ceil(count / recordsPerPage);
    return { recordsPerPage, totalPages };
  }, [count]);

  const { id, category, sender, note, date, status, email } =
    locale.user.noteManagement.tableHeader;

  const tableHeader = [id, category, sender, note, email, date, status];

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleSubmitReply = (id: number) => {
    toggleExpand(id);
    console.log("Reply sent:", {
      noteId: id,
      reply: replies[id],
    });
  };

  return (
    <>
      <Table aria-label="جدول الملاحظات">
        <TableHeader>
          {tableHeader.map((header) => (
            <TableColumn key={header}>{header}</TableColumn>
          ))}
        </TableHeader>

        <TableBody>
          {notes?.map((note) => (
            <Fragment key={note.id}>
              <TableRow
                onClick={() => toggleExpand(note.id)}
                className="cursor-pointer hover:bg-default-100 transition-colors"
              >
                <TableCell>{note.reference_number}</TableCell>
                <TableCell>{note.category.name_ar}</TableCell>
                <TableCell>{note.name}</TableCell>

                <TableCell>
                  <p className="max-w-[260px] truncate">{note.subject}</p>
                </TableCell>
                <TableCell>{note.email}</TableCell>
                <TableCell>
                  {format(new Date(note.created_at), "yyyy-MM-dd")}
                </TableCell>

                <TableCell>
                  <Chip size="sm">{note.status}</Chip>
                </TableCell>
              </TableRow>

              {expandedId === note.id && (
                <TableRow>
                  <TableCell colSpan={7}>
                    <ExpendCell
                      note={note}
                      replies={replies}
                      handleSubmitReply={handleSubmitReply}
                    />
                  </TableCell>
                </TableRow>
              )}
            </Fragment>
          ))}
        </TableBody>
      </Table>
      <PaginationComponent
        totalRecords={count}
        pageSize={recordsPerPage}
        className="flex justify-center items-center"
        setPage={onPageChange}
        page={page}
      />
    </>
  );
}
