"use client";

import { ReminderTableSkeleton } from "@/components";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import type { ReminderListItem } from "@workspace/types";
import { PaginationComponent } from "@workspace/ui";
import { Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

type ReminderTableProps = {
  reminders: ReminderListItem[];
  isLoading?: boolean;
  strings: {
    eventName: string;
    reminderTime: string;
    createdAt: string;
    actions: string;
    emptyState: string;
  };
  onDeleteRequest?: (id: string) => void;
};

export function ReminderTable({
  reminders,
  isLoading = false,
  strings,
  onDeleteRequest,
}: ReminderTableProps) {
  const { lang } = useI18n();
  const [page, setPage] = useState(1);
  const pageSize = paginationLimit.followings;

  const paginatedReminders = useMemo(
    () => reminders.slice((page - 1) * pageSize, page * pageSize),
    [reminders, page, pageSize],
  );

  useEffect(() => {
    if (page > 1 && (page - 1) * pageSize >= reminders.length) {
      setPage(1);
    }
  }, [reminders.length, page, pageSize]);

  if (isLoading) return <ReminderTableSkeleton />;

  const columns = [
    { key: "eventName", label: strings.eventName },
    { key: "reminderTime", label: strings.reminderTime },
    { key: "createdAt", label: strings.createdAt },
    { key: "actions", label: strings.actions },
  ];

  return (
    <div className="flex flex-col gap-4 overflow-x-auto rounded-large border border-default-200">
      <Table aria-label="My reminders" className="min-w-[500px]">
        <TableHeader>
          {columns.map((col) => (
            <TableColumn key={col.key}>{col.label}</TableColumn>
          ))}
        </TableHeader>
        <TableBody items={paginatedReminders} emptyContent={strings.emptyState}>
          {(reminder) => {
            const eventName =
              localize({
                lang,
                object:
                  (reminder.calendar_event_detail as Record<string, unknown>) ??
                  {},
                key: "name",
              }) ?? "—";

            const createdAt = reminder.calendar_event_detail?.event_date
              ? new Date(
                  reminder.calendar_event_detail?.event_date as string,
                ).toLocaleDateString("en-US")
              : "—";

            return (
              <TableRow key={reminder.id}>
                <TableCell className="font-medium">{eventName}</TableCell>
                <TableCell>{reminder.reminder_offset_display ?? "—"}</TableCell>
                <TableCell>{createdAt}</TableCell>
                <TableCell>
                  <Button
                    isIconOnly
                    variant="light"
                    color="danger"
                    size="sm"
                    onPress={() => onDeleteRequest?.(reminder.id)}
                    aria-label={strings.actions}
                  >
                    <Trash2 size={18} className="text-danger" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          }}
        </TableBody>
      </Table>

      {reminders.length > pageSize && (
        <PaginationComponent
          totalRecords={reminders.length}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
        />
      )}
    </div>
  );
}
