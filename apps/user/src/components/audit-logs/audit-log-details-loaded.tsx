"use client";

import { AuditLogDetailRow } from "@/components/audit-logs/audit-log-detail-row";
import { AuditLogObjectTable } from "@/components/audit-logs/audit-log-object-table";
import {
  AUDIT_HIDE_DATA_BEFORE_MODULES,
  filterAuditLogDataObjectForDisplay,
  formatAuditKeyValueCell,
  getLocalizedAuditLogActionChip,
  getSortedObjectKeyValueRows,
} from "@/utils";
import { Card, CardBody, CardHeader, Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { SystemAuditLog } from "@workspace/types";
import React, { useMemo } from "react";

export function AuditLogDetailsLoaded({ log }: { log: SystemAuditLog }) {
  const { locale, lang } = useI18n();
  const t = locale.user.auditLogs;
  const actionLabel = getLocalizedAuditLogActionChip(log.action, t.actionChips);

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

  const additionalData = useMemo(() => {
    const raw = log.additional_data as Record<string, unknown> | undefined;
    const obj = filterAuditLogDataObjectForDisplay(raw, log.module);
    return getSortedObjectKeyValueRows({
      obj,
      formatValue: formatAuditKeyValueCell,
    });
  }, [log.additional_data, log.module]);

  const beforeRows = useMemo(() => {
    const raw = log.data_before as Record<string, unknown> | undefined;
    const obj = filterAuditLogDataObjectForDisplay(raw, log.module);
    return getSortedObjectKeyValueRows({
      obj,
      formatValue: formatAuditKeyValueCell,
    });
  }, [log.data_before, log.module]);

  const afterRows = useMemo(() => {
    const raw = log.data_after as Record<string, unknown> | undefined;
    const obj = filterAuditLogDataObjectForDisplay(raw, log.module);
    return getSortedObjectKeyValueRows({
      obj,
      formatValue: formatAuditKeyValueCell,
    });
  }, [log.data_after, log.module]);

  return (
    <div className="w-full mx-auto flex flex-col gap-8 p-4 md:p-7">
      <Card shadow="sm" className="border border-default-200">
        <CardHeader className="flex flex-col items-start gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold">{log.module_display}</h1>
            <Chip size="sm" variant="flat" color="primary">
              {actionLabel}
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
            label={t.fields.sourceIp}
            value={log.source_ip ?? "—"}
          />
        </CardBody>
      </Card>

      {additionalData.length > 0 ? (
        <AuditLogObjectTable
          title={t.sections.additionalData}
          rows={additionalData}
        />
      ) : null}

      {beforeRows.length > 0 &&
      !AUDIT_HIDE_DATA_BEFORE_MODULES.has(log.module) ? (
        <AuditLogObjectTable title={t.sections.dataBefore} rows={beforeRows} />
      ) : null}

      {afterRows.length > 0 ? (
        <AuditLogObjectTable title={t.sections.dataAfter} rows={afterRows} />
      ) : null}
    </div>
  );
}
