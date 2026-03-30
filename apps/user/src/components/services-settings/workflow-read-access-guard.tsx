"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo } from "react";

/** Restricts workflow routes to users with workflow.workflow.read_workflow. */
export function WorkflowReadAccessGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { permissionsMatrix } = useAuthStore();

  const canReadWorkflow = useMemo(
    () =>
      isAuthorized({
        permissions: ["workflow.workflow.read_workflow"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  if (!canReadWorkflow) {
    return <UnauthorizedAlert />;
  }

  return <>{children}</>;
}
