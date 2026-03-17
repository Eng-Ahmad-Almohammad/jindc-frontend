"use client";

import { StatisticalDataRequestForm } from "@/components";
import React from "react";

type StatisticalDataRequestStep3Props = {
  previous: string;
  cancel: string;
  onPrevious: () => void;
  onCancel: () => void;
};

export function StatisticalDataRequestStep3({
  previous,
  cancel,
  onPrevious,
  onCancel,
}: StatisticalDataRequestStep3Props) {
  return (
    <StatisticalDataRequestForm
      previous={previous}
      cancel={cancel}
      onPrevious={onPrevious}
      onCancel={onCancel}
    />
  );
}
