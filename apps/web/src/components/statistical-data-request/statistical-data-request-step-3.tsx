"use client";

import { StatisticalDataRequestForm } from "@/components";
import React from "react";

export function StatisticalDataRequestStep3({
  previous,
  cancel,
  onPrevious,
  onCancel,
}: {
  previous: string;
  cancel: string;
  onPrevious: () => void;
  onCancel: () => void;
}) {
  return (
    <StatisticalDataRequestForm
      previous={previous}
      cancel={cancel}
      onPrevious={onPrevious}
      onCancel={onCancel}
    />
  );
}
