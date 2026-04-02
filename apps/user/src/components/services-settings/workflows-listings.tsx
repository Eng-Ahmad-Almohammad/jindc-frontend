"use client";

import { isAuthorized } from "@/auth";
import { WorkflowCard } from "@/components";
import {
  useExportWorkflowStepDeadlineConfigCsv,
  useGetWorkflows,
} from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Skeleton, addToast } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PaginationComponent, UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo, useState } from "react";

function triggerCsvDownload({
  base64,
  filename,
}: {
  base64: string;
  filename: string;
}) {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const blob = new Blob([bytes], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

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

  const { mutateAsync: exportCsv, isPending: isExporting } =
    useExportWorkflowStepDeadlineConfigCsv();

  const canExportWorkflowStepDeadlineConfig = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "workflow.workflowstepdeadlineconfig.export_workflowstepdeadlineconfig",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const onExportCsv = async () => {
    try {
      const result = await exportCsv();

      if (result.success) {
        triggerCsvDownload({
          base64: result.data,
          filename: result.filename,
        });
        addToast({
          title: locale.toasts.SUCCEEDED,
          color: "success",
        });
      } else {
        addToast({
          title: result.message,
          color: "danger",
        });
      }
    } catch {
      addToast({
        title: locale.toasts.ERROR_OCCURRED,
        color: "danger",
      });
    }
  };

  const { buttons } = locale.common.global;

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
    <div className="flex flex-col gap-4">
      {canExportWorkflowStepDeadlineConfig ? (
        <div className="flex justify-end">
          <Button
            size="sm"
            color="primary"
            variant="flat"
            isLoading={isExporting}
            onPress={onExportCsv}
          >
            {buttons.exportCsv}
          </Button>
        </div>
      ) : null}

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
    </div>
  );
}
