"use client";

import { Button, Skeleton } from "@heroui/react";
import React from "react";

type StatisticalDataRequestStep1Props = {
  instructions: string;
  instructionText: string | null | undefined;
  isPending: boolean;
  next: string;
  onNext: () => void;
};

export function StatisticalDataRequestStep1({
  instructions,
  instructionText,
  isPending,
  next,
  onNext,
}: StatisticalDataRequestStep1Props) {
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">{instructions}</h2>

      {isPending ? (
        <Skeleton className="h-24 w-full rounded-lg" />
      ) : (
        <p className="text-default-600 whitespace-pre-wrap">
          {instructionText || "-"}
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <Button color="primary" onPress={onNext}>
          {next}
        </Button>
      </div>
    </>
  );
}
