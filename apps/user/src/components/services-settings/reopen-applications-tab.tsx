"use client";

import { ApplicationsList } from "@/components";
import { useGetWorkflowInstances } from "@/hooks";
import React, { useMemo } from "react";

export function ReopenApplicationsTab() {
  const { data: completedData, isPending: isCompletedPending } =
    useGetWorkflowInstances({ application_state: "closed" });

  const poolItems = useMemo(
    () => completedData?.data?.results ?? [],
    [completedData],
  );

  return (
    <ApplicationsList
      poolItems={poolItems}
      variant="completed"
      isPending={isCompletedPending}
    />
  );
}
