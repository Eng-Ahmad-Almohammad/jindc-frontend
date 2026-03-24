"use client";

import { AuditLogDetailRow } from "@/components/audit-logs/audit-log-detail-row";
import { AuditLogObjectTable } from "@/components/audit-logs/audit-log-object-table";
import { formatAuditKeyValueCell, getSortedObjectKeyValueRows } from "@/utils";
import { Card, CardBody, CardHeader, Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { SystemAuditLog } from "@workspace/types";
import React, { useMemo } from "react";

export function AuditLogDetailsLoaded({ log }: { log: SystemAuditLog }) {
  const { locale, lang } = useI18n();
  const t = locale.user.auditLogs;

  const formattedTime = useMemo(() => {
    try {
      return new Date(log.timestamp).toLocaleString(
        lang === "ar" ? "ar-SA" : "en-GB",
        { dateStyle: "full", timeStyle: "medium" },
      );
    } catch {
      return log.timestamp;
    }
  }, [lang, log.timestamp]);

  const beforeRows = useMemo(
    () =>
      getSortedObjectKeyValueRows({
        obj: log.data_before as Record<string, unknown> | undefined,
        formatValue: formatAuditKeyValueCell,
      }),
    [log.data_before],
  );

  const afterRows = useMemo(
    () =>
      getSortedObjectKeyValueRows({
        obj: log.data_after as Record<string, unknown> | undefined,
        formatValue: formatAuditKeyValueCell,
      }),
    [log.data_after],
  );

  return (
    <div className="w-full mx-auto flex flex-col gap-8 p-4 md:p-7">
      <Card shadow="sm" className="border border-default-200">
        <CardHeader className="flex flex-col items-start gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold">{log.module_display}</h1>
            <Chip size="sm" variant="flat" color="primary">
              {log.action}
            </Chip>
            <Chip size="sm" variant="bordered" color="success">
              {log.result}
            </Chip>
          </div>
        </CardHeader>
        <CardBody className="grid gap-3 text-sm">
          <AuditLogDetailRow label={t.fields.timestamp} value={formattedTime} />
          <AuditLogDetailRow
            label={t.fields.actor}
            value={log.actor?.full_name ?? t.noActor}
          />
          {log.actor?.email ? (
            <AuditLogDetailRow
              label={t.fields.actorEmail}
              value={log.actor.email}
            />
          ) : null}
          <AuditLogDetailRow label={t.fields.module} value={log.module} />
          <AuditLogDetailRow
            label={t.fields.contentType}
            value={
              log.content_type === null || log.content_type === undefined
                ? "—"
                : String(log.content_type)
            }
          />
          <AuditLogDetailRow
            label={t.fields.contentTypeModel}
            value={log.content_type_model ?? "—"}
          />
          <AuditLogDetailRow
            label={t.fields.objectId}
            value={log.object_id || "—"}
          />
          <AuditLogDetailRow
            label={t.fields.sourceIp}
            value={log.source_ip ?? "—"}
          />
          <AuditLogDetailRow
            label={t.fields.userAgent}
            value={log.user_agent ?? "—"}
          />
          {log.additional_data &&
          Object.keys(log.additional_data).length > 0 ? (
            <AuditLogDetailRow
              label={t.fields.additionalData}
              value={formatAuditKeyValueCell(log.additional_data)}
            />
          ) : null}
        </CardBody>
      </Card>

      {beforeRows.length > 0 ? (
        <AuditLogObjectTable title={t.sections.dataBefore} rows={beforeRows} />
      ) : null}
      {afterRows.length > 0 ? (
        <AuditLogObjectTable title={t.sections.dataAfter} rows={afterRows} />
      ) : null}
    </div>
  );
}
