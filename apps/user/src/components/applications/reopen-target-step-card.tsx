"use client";

import { Card, CardBody } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import type { WorkflowReopenTargetStep } from "@workspace/types";
import React from "react";

export function ReopenTargetStepCard({
  step,
  isSelected,
  onSelect,
}: {
  step: WorkflowReopenTargetStep;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const { lang, locale } = useI18n();
  const { reopenModal } = locale.user.applications;
  const title =
    lang === "ar" ? step.step_name_ar : step.step_name_en;

  return (
    <Card
      isPressable
      className={`rounded-xl border transition-colors ${
        isSelected
          ? "border-primary ring-2 ring-primary bg-primary-50 dark:bg-primary-900/20"
          : "border-default-200 hover:border-default-400"
      }`}
      onPress={onSelect}
    >
      <CardBody className="gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <span className="text-sm font-semibold text-foreground">{title}</span>
          <span className="shrink-0 rounded-md bg-default-100 px-2 py-0.5 text-xs text-default-600">
            {reopenModal.stepOrderLabel} {step.step_order}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-default-500">
          {step.is_initial && (
            <span className="rounded-full bg-success-100 px-2 py-0.5 text-success-700">
              {reopenModal.initialStep}
            </span>
          )}
          <span className="rounded-full bg-default-100 px-2 py-0.5 capitalize">
            {step.status}
          </span>
        </div>
      </CardBody>
    </Card>
  );
}
