"use client";

import { isAuthorized } from "@/auth";
import { AuditLogListCard } from "@/components/audit-logs/audit-log-list-card";
import { useGetAuditLogs } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { AUDIT_LOG_MODULES, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  HeroCard,
  PaginationComponent,
  UnauthorizedAlert,
} from "@workspace/ui";
import React, { useEffect, useMemo, useState } from "react";

export function AuditLogsListings() {
  const [page, setPage] = useState(1);
  const pageSize = paginationLimit.auditLogs;
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { filters } = useFilters<{ search?: string; module?: string }>();
  const { empty } = locale.common.global;
  const {
    emptyList,
    filters: filterLabels,
    modules: moduleLabels,
  } = locale.user.auditLogs;

  const moduleOptions = useMemo(
    () => [
      { key: "all", label: filterLabels.allModules },
      ...AUDIT_LOG_MODULES.map((key) => ({
        key,
        label: moduleLabels[key],
      })),
    ],
    [filterLabels.allModules, moduleLabels],
  );

  const canReadAuditLogs = useMemo(
    () =>
      isAuthorized({
        permissions: ["audit.auditlog.read_auditlog"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const { isPending, isRefetching, data } = useGetAuditLogs({
    page,
    pageSize,
    enabled: canReadAuditLogs,
    search: filters?.search,
    module: filters?.module,
  });

  useEffect(() => {
    setPage(1);
  }, [filters?.search, filters?.module]);

  const results = data?.data?.results ?? [];
  const count = data?.data?.count ?? 0;
  const isEmpty = !isPending && results?.length === 0;
  const showSkeleton = isPending || isRefetching;

  if (!canReadAuditLogs) return <UnauthorizedAlert />;

  return (
    <div className="flex flex-col gap-4">
      <HeroCard
        endContent={
          <section className="flex w-full flex-wrap items-end justify-end gap-5">
            <Filter
              paramKey="search"
              type="search"
              className="w-fit min-w-[180px]"
              searchProps={{
                size: "sm",
                label: locale.common.global.search?.placeholder,
                placeholder: locale.common.global.search?.placeholder,
              }}
            />

            <Filter
              paramKey="module"
              type="select"
              options={moduleOptions}
              className="w-fit"
              selectProps={{
                size: "sm",
                label: filterLabels.module,
                placeholder: filterLabels.module,
                classNames: {
                  trigger: "min-w-[300px] max-w-[min(100%,420px)]",
                  innerWrapper: "min-w-[300px] max-w-[min(100%,420px)]",
                  listbox: "min-w-[300px] max-w-[min(100%,420px)]",
                  listboxWrapper: "min-w-[300px] max-w-[min(100%,420px)]",
                  value: "min-w-[300px] max-w-[min(100%,420px)]",
                },
              }}
            />
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {locale.user.auditLogs.breadcrumbs.auditLogs}
        </h1>
      </HeroCard>

      <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 lg:grid-cols-3">
        {showSkeleton &&
          Array.from({ length: pageSize })?.map((_, index) => (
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
      </div>

      <PaginationComponent
        totalRecords={count}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
      />
    </div>
  );
}
