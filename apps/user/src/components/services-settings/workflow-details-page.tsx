"use client";

import { isAuthorized } from "@/auth";
import {
  WorkflowStepEditModal,
  WorkflowStepsListings,
} from "@/components";
import { useAuthStore } from "@/stores";
import { WorkflowStep } from "@workspace/types";
import { useParams } from "next/navigation";
import React, { useMemo, useState } from "react";

export function WorkflowDetailsPage() {
  const params = useParams();
  const workflowId = params?.workflowId as string;
  const { permissionsMatrix } = useAuthStore();

  const canWriteWorkflowStepDeadlineConfig = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "workflow.workflowstepdeadlineconfig.write_workflowstepdeadlineconfig",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const [editingStep, setEditingStep] = useState<WorkflowStep | null>(
    null,
  );

  const handleEditStep = (step: WorkflowStep) => {
    if (!canWriteWorkflowStepDeadlineConfig) return;
    setEditingStep(step);
  };

  const handleCloseEdit = () => {
    setEditingStep(null);
  };

  return (
    <section className="flex flex-col gap-4 p-5">
      <WorkflowStepsListings
        workflowId={workflowId}
        canEditDeadline={canWriteWorkflowStepDeadlineConfig}
        onEdit={handleEditStep}
      />

      <WorkflowStepEditModal
        step={editingStep}
        isOpen={!!editingStep}
        canWrite={canWriteWorkflowStepDeadlineConfig}
        onOpenChange={(open) => !open && handleCloseEdit()}
      />
    </section>
  );
}
