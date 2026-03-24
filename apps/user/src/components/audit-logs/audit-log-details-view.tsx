"use client";

import { AuditLogDetailsLoaded } from "@/components/audit-logs/audit-log-details-loaded";
import { useGetAuditLogDetails } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { useParams } from "next/navigation";
import React from "react";

export function AuditLogDetailsView() {
  const { logId } = useParams<{ logId: string }>();
  const id = typeof logId === "string" ? logId : "";
  const { locale } = useI18n();
  const t = locale.user.auditLogs;

  const { isPending, data } = useGetAuditLogDetails({ logId: id });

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
