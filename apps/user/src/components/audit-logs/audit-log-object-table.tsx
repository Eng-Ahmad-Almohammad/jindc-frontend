"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function AuditLogObjectTable({
  title,
  rows,
}: {
  title: string;
  rows: { key: string; value: string }[];
}) {
  const { locale } = useI18n();
  const {
    key: keyLabel,
    value: valueLabel,
    noEntries,
  } = locale.user.auditLogs.table;

  const displayRows =
    rows?.length > 0 ? rows : [{ key: "—", value: noEntries }];

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <Table
        aria-label={title}
        classNames={{ wrapper: "shadow-none rounded-xl" }}
      >
        <TableHeader>
          <TableColumn align="center">{keyLabel}</TableColumn>
          <TableColumn align="center">{valueLabel}</TableColumn>
        </TableHeader>

        <TableBody emptyContent="—">
          {displayRows?.map((row) => (
            <TableRow key={row.key}>
              <TableCell className="whitespace-nowrap text-center align-middle font-medium">
                {row.key}
              </TableCell>
              <TableCell className="text-center align-middle w-3xl">
                <pre className="mx-auto max-h-48 max-w-full overflow-auto whitespace-pre-wrap break-all text-center text-sm font-sans">
                  {row.value}
                </pre>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
