"use client";

import React from "react";

export type TransferToResearcherStepperProps = {
  currentStep: number;
  totalSteps: number;
  stepDescriptions: Record<string, string>;
  steps: Record<string, string>;
};

export function TransferToResearcherStepper({
  currentStep,
  totalSteps,
  stepDescriptions,
  steps,
}: TransferToResearcherStepperProps) {
  const stepNumbers = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className="flex flex-col gap-2 mb-4">
      <div className="grid grid-cols-3 text-xs text-default-500">
        {stepNumbers?.map((step) => (
          <div key={step} className="flex justify-center">
            <span
              className={
                step === currentStep ? "font-semibold text-foreground" : ""
              }
            >
              {stepDescriptions[`step${step}`] ?? ""}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stepNumbers.map((step) => (
          <div
            key={step}
            className={`h-2 rounded-full transition-colors ${
              step <= currentStep ? "bg-primary" : "bg-default-200"
            }`}
            aria-label={`${steps[`step${step}`] ?? ""} ${step} ${totalSteps}`}
          />
        ))}
      </div>
    </div>
  );
}
