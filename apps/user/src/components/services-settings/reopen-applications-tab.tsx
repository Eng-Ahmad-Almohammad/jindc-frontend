"use client";

import { isAuthorized } from "@/auth";
import { ApplicationsList } from "@/components";
import { useGetWorkflowInstances } from "@/hooks";
import { useAuthStore } from "@/stores";
import { UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo } from "react";

export function ReopenApplicationsTab() {
  const { permissionsMatrix } = useAuthStore();

  const canReadWorkflowInstances = useMemo(
    () =>
      isAuthorized({
        permissions: ["workflow.workflowinstance.read_workflowinstance"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const { data: completedData, isPending: isCompletedPending } =
    useGetWorkflowInstances({
      application_state: "closed",
      enabled: canReadWorkflowInstances,
    });

  const poolItems = useMemo(
    () => completedData?.data?.results ?? [],
    [completedData],
  );

  if (!canReadWorkflowInstances) {
    return <UnauthorizedAlert />;
  }

  return (
    <ApplicationsList
      poolItems={poolItems}
      variant="completed"
      isPending={isCompletedPending}
    />
  );
}
