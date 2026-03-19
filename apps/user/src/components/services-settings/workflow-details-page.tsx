"use client";

import {
  WorkflowStepEditModal,
  WorkflowStepsListings,
} from "@/components";
import { WorkflowStep } from "@workspace/types";
import { useParams } from "next/navigation";
import React, { useState } from "react";

export function WorkflowDetailsPage() {
  const params = useParams();
  const workflowId = params?.workflowId as string;

  const [editingStep, setEditingStep] = useState<WorkflowStep | null>(
    null,
  );

  const handleEditStep = (step: WorkflowStep) => {
    setEditingStep(step);
  };

  const handleCloseEdit = () => {
    setEditingStep(null);
  };

  return (
    <section className="flex flex-col gap-4 p-5">
      <WorkflowStepsListings
        workflowId={workflowId}
        onEdit={handleEditStep}
      />

      <WorkflowStepEditModal
        step={editingStep}
        isOpen={!!editingStep}
        onOpenChange={(open) => !open && handleCloseEdit()}
      />
    </section>
  );
}
