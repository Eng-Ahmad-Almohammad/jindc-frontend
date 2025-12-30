"use client";

import { KPICard } from "@/components";
import { useGetKPIs } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function KPIsListings() {
  const { locale } = useI18n();
  const { isPending, isRefetching, data } = useGetKPIs();

  const { empty } = locale.common.global;

  return (
    <menu className="grid gap-4 p-5 md:grid-cols-3 lg:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.datasets }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {data?.data?.results?.length === 0 && (
        <p className="col-span-full mx-auto my-10">{empty?.kpis}</p>
      )}

      {data?.data?.results?.map((kpi) => (
        <KPICard key={kpi?.id} kpi={kpi} />
      ))}
    </menu>
  );
}
