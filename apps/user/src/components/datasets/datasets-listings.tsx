"use client";

import { isAuthorized } from "@/auth";
import { DatasetCard } from "@/components";
import { useGetDatasets } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo } from "react";

interface DatasetsListingsProps {
  type: "published" | "unpublished" | "all";
}

export function DatasetsListings({ type }: DatasetsListingsProps) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { isPending, isRefetching, data } = useGetDatasets({ type });

  const { canReadDataset, canWriteDataset } = useMemo(
    () => ({
      canReadDataset: isAuthorized({
        permissions: ["superset_integration.dataset.read_dataset"],
        permissionsMatrix,
      }),
      canWriteDataset: isAuthorized({
        permissions: ["superset_integration.dataset.write_dataset"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadDataset && !canWriteDataset) return <UnauthorizedAlert />;

  const { empty } = locale.common.global;

  return (
    <menu className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.datasets }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {data?.data?.results?.length === 0 && (
        <p className="col-span-full mx-auto my-10">{empty?.datasets}</p>
      )}

      {data?.data?.results?.map((dataset) => (
        <DatasetCard key={dataset?.id} dataset={dataset} />
      ))}
    </menu>
  );
}
