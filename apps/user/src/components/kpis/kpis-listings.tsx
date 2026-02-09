"use client";

import { KPICard } from "@/components";
import { useGetKPIs } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PaginationComponent } from "@workspace/ui";
import React, { useState } from "react";

export function KPIsListings({
  pageSize = paginationLimit?.kpis,
  entityId,
  isDetailsKpi = false,
  place = "main",
}: {
  pageSize?: number;
  entityId?: string;
  isDetailsKpi?: boolean;
  place?: "main" | "gov" | "topic" | "section";
}) {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);
  const { isPending, isRefetching, data } = useGetKPIs({
    page,
    pageSize,
    entityId,
    isDetailsKpi,
    place,
  });

  const { empty } = locale.common.global;

  const isEmpty = data?.data?.results?.length === 0;

  return (
    <menu className="grid gap-4 p-5 md:grid-cols-3 lg:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.datasets }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {!isPending && isEmpty && (
        <p className="col-span-full mx-auto my-10">{empty?.kpis}</p>
      )}

      {!isPending &&
        !isEmpty &&
        data?.data?.results?.map((kpi) => <KPICard key={kpi?.id} kpi={kpi} />)}

      <PaginationComponent
        totalRecords={data?.data?.count || 0}
        page={page}
        pageSize={paginationLimit?.kpis}
        setPage={setPage}
      />
    </menu>
  );
}
