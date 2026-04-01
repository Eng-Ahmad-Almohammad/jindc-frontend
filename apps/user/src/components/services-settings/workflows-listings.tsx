"use client";

import { isAuthorized } from "@/auth";
import { WorkflowCard } from "@/components";
import { useGetWorkflows } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PaginationComponent, UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function WorkflowsListings() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const [page, setPage] = useState(1);

  const canReadWorkflow = useMemo(
    () =>
      isAuthorized({
        permissions: ["workflow.workflow.read_workflow"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const { isPending, isRefetching, data } = useGetWorkflows({
    page,
    pageSize: paginationLimit.workflows,
    enabled: canReadWorkflow,
  });

  const isEmpty = !data?.data?.results?.length;
  const emptyMessage =
    locale.common.global.empty?.workflows ?? "No workflows available.";

  if (!canReadWorkflow) {
    return <UnauthorizedAlert />;
  }

  return (
    <menu className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.workflows })?.map(
            (_, index) => (
              <Skeleton key={index} className="min-h-32 rounded-lg" />
            ),
          )}
        </>
      )}

      {!isPending && !isRefetching && isEmpty && (
        <p className="col-span-full mx-auto my-10">{emptyMessage}</p>
      )}

      {!isPending &&
        !isRefetching &&
        !isEmpty &&
        data?.data?.results?.map((workflow) => (
          <WorkflowCard key={workflow.id} workflow={workflow} />
        ))}

      <PaginationComponent
        totalRecords={data?.data?.count ?? 0}
        page={page}
        pageSize={paginationLimit.workflows}
        setPage={setPage}
      />
    </menu>
  );
}
