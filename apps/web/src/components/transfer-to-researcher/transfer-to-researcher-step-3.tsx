"use client";

import { TransferToResearcherForm } from "@/components";
import React from "react";

type TransferToResearcherStep3Props = {
  previous: string;
  cancel: string;
  onPrevious: () => void;
  onCancel: () => void;
};

export function TransferToResearcherStep3({
  previous,
  cancel,
  onPrevious,
  onCancel,
}: TransferToResearcherStep3Props) {
  return (
    <TransferToResearcherForm
      previous={previous}
      cancel={cancel}
      onPrevious={onPrevious}
      onCancel={onCancel}
    />
  );
}
