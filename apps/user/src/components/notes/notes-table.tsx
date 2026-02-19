"use client";

import { ExpendCell } from "@/components";
import { useReplyFeedback } from "@/hooks";
import {
  Chip,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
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
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { locale } = useI18n();

  const { recordsPerPage } = useMemo(() => {
    const recordsPerPage = paginationLimit.notes;
    const totalPages = Math.ceil(count / recordsPerPage);
    return { recordsPerPage, totalPages };
  }, [count]);

  const { mutateAsync: createReply, isPending } = useReplyFeedback();
  const queryClient = useQueryClient();

  const { id, category, sender, note, date, status, email } =
    locale.user.noteManagement.tableHeader;

  const { replySuccess, replyError } = locale.user.noteManagement.errorMessages;
  const tableHeader = [id, category, sender, note, email, date, status];

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleSubmitReply = async (id: string, replyValue: string) => {
    const response = await createReply({
      feedbackId: id,
      data: { reply: replyValue },
    });
    if (response.success) {
      addToast({
        title: replySuccess,
        color: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["GetFeedback"] });
      toggleExpand(id);
    } else {
      addToast({
        title: replyError,
        color: "danger",
      });
    }
  };

  return (
    <Fragment>
      <Table
        aria-label="جدول الملاحظات"
        classNames={{
          wrapper: " shadow-none",
        }}
      >
        <TableHeader>
          {tableHeader.map((header) => (
            <TableColumn key={header}>{header}</TableColumn>
          ))}
        </TableHeader>

        <TableBody>
          {notes?.map((note) => (
            <Fragment key={note.id}>
              <TableRow
                onClick={() => {
                  toggleExpand(String(note.id));
                }}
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
                  <Chip
                    size="sm"
                    variant="flat"
                    color={note.status === "open" ? "success" : "danger"}
                  >
                    {
                      locale.user.noteManagement.status[
                        note.status as keyof typeof locale.user.noteManagement.status
                      ]
                    }
                  </Chip>
                </TableCell>
              </TableRow>

              {expandedId === String(note.id) && (
                <TableRow>
                  <TableCell colSpan={7}>
                    <ExpendCell
                      note={note}
                      replies={note.reply}
                      handleSubmitReply={handleSubmitReply}
                      isLoading={isPending}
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
    </Fragment>
  );
}
