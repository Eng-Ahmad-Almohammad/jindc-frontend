"use client";

import { isAuthorized } from "@/auth";
import { AuditLogDetailsLoaded } from "@/components/audit-logs/audit-log-details-loaded";
import { useGetAuditLogDetails } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function AuditLogDetailsView() {
  const { logId } = useParams<{ logId: string }>();
  const id = typeof logId === "string" ? logId : "";
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const t = locale.user.auditLogs;

  const canReadAuditLogs = useMemo(
    () =>
      isAuthorized({
        permissions: ["audit.auditlog.read_auditlog"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const { isPending, data } = useGetAuditLogDetails({
    logId: id,
    enabled: canReadAuditLogs,
  });

  if (!canReadAuditLogs) {
    return <UnauthorizedAlert />;
  }

  if (isPending) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-6 p-4 md:p-7">
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (!data?.success || !data.data) {
    return <p className="mx-auto max-w-4xl p-7 text-danger">{t.loadError}</p>;
  }

  return <AuditLogDetailsLoaded log={data.data} />;
}
