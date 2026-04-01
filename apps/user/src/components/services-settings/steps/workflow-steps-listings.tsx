"use client";

import { WorkflowStepCard } from "@/components";
import { useGetWorkflowSteps } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { WorkflowStep } from "@workspace/types";
import { PaginationComponent } from "@workspace/ui";
import React, { useState } from "react";

export function WorkflowStepsListings({
  workflowId,
  canEditDeadline = false,
  onEdit,
}: {
  workflowId: string;
  canEditDeadline?: boolean;
  onEdit: (step: WorkflowStep) => void;
}) {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);

  const { isPending, isRefetching, data } = useGetWorkflowSteps({
    workflowId,
    page,
    pageSize: paginationLimit.workflowSteps,
  });

  const isEmpty = !data?.data?.results?.length;
  const emptyMessage =
    locale.common.global.empty?.workflowSteps ?? "No workflow steps available.";

  return (
    <div className="flex flex-col gap-4">
      <menu className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(isPending || isRefetching) && (
          <>
            {Array.from({
              length: paginationLimit.workflowSteps,
            })?.map((_, index) => (
              <Skeleton key={index} className="min-h-24 rounded-lg" />
            ))}
          </>
        )}

        {!isPending && !isRefetching && isEmpty && (
          <p className="col-span-full mx-auto my-10">{emptyMessage}</p>
        )}

        {!isPending &&
          !isRefetching &&
          !isEmpty &&
          data?.data?.results?.map((step) => (
            <WorkflowStepCard
              key={step.id}
              step={step}
              canEdit={canEditDeadline}
              onEdit={() => onEdit(step)}
            />
          ))}

        <PaginationComponent
          totalRecords={data?.data?.count ?? 0}
          page={page}
          pageSize={paginationLimit.workflowSteps}
          setPage={setPage}
        />
      </menu>
    </div>
  );
}
