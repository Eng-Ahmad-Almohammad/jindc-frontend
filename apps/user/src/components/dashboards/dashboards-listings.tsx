"use client";

import { DashboardCard } from "@/components";
import { useGetDashboards } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import React from "react";

interface DashboardsListingsProps {
  type: "published" | "unpublished";
}

export function DashboardsListings({ type }: DashboardsListingsProps) {
  const { locale } = useI18n();
  const { isPending, isRefetching, data } = useGetDashboards({ type });

  const { empty } = locale.common.global;

  return (
    <menu className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.dashboards }).map(
            (_, index) => (
              <Skeleton key={index} className="min-h-32 rounded-lg" />
            ),
          )}
        </>
      )}

      {data?.data?.length === 0 && (
        <p className="col-span-full mx-auto my-10">{empty?.dashboards}</p>
      )}

      {data?.data?.map((dashboard) => (
        <DashboardCard key={dashboard?.id} dashboard={dashboard} />
      ))}
    </menu>
  );
}
