"use client";

import { isAuthorized } from "@/auth";
import { DatasetCard, UpdateDatasetModal } from "@/components";
import { useGetDatasets } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Spinner } from "@heroui/react";
import { useFilters } from "@js-empire/emperor-ui";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { WorkflowFilterStatus } from "@workspace/types";
import { PaginationComponent, UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo, useState } from "react";

interface DatasetsListingsProps {
  type: "published" | "unpublished" | "all";
  parent_id?: string;
}

export function DatasetsListings({ type, parent_id }: DatasetsListingsProps) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const [page, setPage] = useState(1);
  const { filters } = useFilters<{
    workflow_status?: WorkflowFilterStatus;
  }>();

  const { isPending, data } = useGetDatasets({
    type,
    page,
    pageSize: paginationLimit?.datasets,
    parent_id,
    ...filters,
  });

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

  const { empty } = locale.common.global;
  const isEmpty = data?.data?.results?.length === 0;

  if (!canReadDataset && !canWriteDataset) return <UnauthorizedAlert />;

  return (
    <div className="w-full flex flex-col gap-4 items-center">
      {isPending && (
        <Spinner color="primary" size="lg" className="m-auto my-20" />
      )}

      {!isPending && isEmpty && (
        <p className="mx-auto my-10">{empty?.datasets}</p>
      )}

      <menu className="w-full grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {!isPending &&
          !isEmpty &&
          data?.data?.results?.map((dataset) => (
            <DatasetCard key={dataset?.id} dataset={dataset} />
          ))}
      </menu>

      <PaginationComponent
        totalRecords={data?.data?.count || 0}
        page={page}
        pageSize={paginationLimit?.datasets}
        setPage={setPage}
      />

      <UpdateDatasetModal />
    </div>
  );
}
