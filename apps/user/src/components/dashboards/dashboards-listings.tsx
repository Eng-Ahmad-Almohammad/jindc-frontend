"use client";

import { DashboardCard, UpdateDashboardModal } from "@/components";
import { useGetDashboards } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import React from "react";

interface DashboardsListingsProps {
  sectionId?: string;
}

export function DashboardsListings({ sectionId }: DashboardsListingsProps) {
  const { locale } = useI18n();
  const { isPending, isRefetching, data } = useGetDashboards({
    entityId: sectionId,
    section_id: sectionId,
  });

  const { empty } = locale.common.global;

  return (
    <div className="w-full flex flex-col gap-4">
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

        {data?.data?.results?.length === 0 && (
          <p className="col-span-full mx-auto my-10">{empty?.dashboards}</p>
        )}

        {data?.data?.results?.map((dashboard) => (
          <DashboardCard key={dashboard?.id} dashboard={dashboard} />
        ))}
      </menu>

      <UpdateDashboardModal />
    </div>
  );
}
