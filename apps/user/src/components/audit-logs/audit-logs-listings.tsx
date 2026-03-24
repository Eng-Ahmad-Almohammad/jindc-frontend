"use client";

import { AuditLogListCard } from "@/components/audit-logs/audit-log-list-card";
import { useGetAuditLogs } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PaginationComponent } from "@workspace/ui";
import React, { useState } from "react";

export function AuditLogsListings() {
  const [page, setPage] = useState(1);
  const pageSize = paginationLimit.auditLogs;
  const { locale } = useI18n();
  const { empty } = locale.common.global;
  const { emptyList } = locale.user.auditLogs;

  const { isPending, isRefetching, data } = useGetAuditLogs({ page, pageSize });

  const results = data?.data?.results ?? [];
  const count = data?.data?.count ?? 0;
  const isEmpty = !isPending && results.length === 0;
  const showSkeleton = isPending || isRefetching;

  return (
    <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 lg:grid-cols-3">
      {showSkeleton &&
        Array.from({ length: pageSize }).map((_, index) => (
          <Skeleton key={index} className="min-h-28 rounded-xl" />
        ))}

      {!showSkeleton && isEmpty && (
        <p className="col-span-full mx-auto my-10 text-default-500">
          {empty?.auditLogs ?? emptyList}
        </p>
      )}

      {!showSkeleton &&
        !isEmpty &&
        results?.map((log) => <AuditLogListCard key={log.id} log={log} />)}

      <PaginationComponent
        totalRecords={count}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
      />
    </div>
  );
}
