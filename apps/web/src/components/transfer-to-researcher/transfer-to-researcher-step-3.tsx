"use client";

import { Button } from "@heroui/react";
import { TransferToResearcherForm } from "@/components/transfer-to-researcher/transfer-to-researcher-form";
import React from "react";

type TransferToResearcherStep3Props = {
  previous: string;
  onPrevious: () => void;
};

export function TransferToResearcherStep3({
  previous,
  onPrevious,
}: TransferToResearcherStep3Props) {
  return (
    <>
      <TransferToResearcherForm />
      <div className="mt-4">
        <Button variant="bordered" onPress={onPrevious}>
          {previous}
        </Button>
      </div>
    </>
  );
}
