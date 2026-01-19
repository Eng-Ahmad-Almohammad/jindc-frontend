"use client";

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
import React, { Fragment, useState } from "react";

import { ExpendCell } from "@/components";

export function NotesTable({ notes }: { notes: Note[] }) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [replies] = useState<Record<number, string>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const { locale } = useI18n();

  const recordsPerPage = paginationLimit.notes;
  const totalPages = Math.ceil(notes.length / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const paginatedNotes = notes.slice(startIndex, endIndex);

  const { id, category, sender, note, date, status, email } =
    locale.user.noteManagement.tableHeader;

  const tableHeader = [id, category, sender, note, email, date, status];

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // const handleReplyChange = (id: number, value: string) => {
  //   setReplies((prev) => ({ ...prev, [id]: value }));
  // };

  const handleSubmitReply = (id: number) => {
    toggleExpand(id);
    console.log("Reply sent:", {
      noteId: id,
      reply: replies[id],
    });
  };

  const statusColor = (status: Note["status"]) => {
    switch (status) {
      case "مفتوحة":
        return "success";
      case "مغلقة":
        return "warning";
    }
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
          {paginatedNotes.map((note) => (
            <Fragment key={note.id}>
              <TableRow
                onClick={() => toggleExpand(note.id)}
                className="cursor-pointer hover:bg-default-100 transition-colors"
              >
                <TableCell>{note.id}</TableCell>
                <TableCell>{note.category}</TableCell>
                <TableCell>{note.sender}</TableCell>

                <TableCell>
                  <p className="max-w-[260px] truncate">{note.subject}</p>
                </TableCell>
                <TableCell>{note.email}</TableCell>
                <TableCell>{note.date}</TableCell>

                <TableCell>
                  <Chip size="sm" color={statusColor(note.status)}>
                    {note.status}
                  </Chip>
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
      {notes.length > recordsPerPage && (
        <PaginationComponent
          total={totalPages}
          page={currentPage}
          onChange={(page) => setCurrentPage(page)}
        />
      )}
    </>
  );
}
