"use client";

import { Skeleton } from "@heroui/react";
import React from "react";
export function MetadataFormSkeleton({
  showSaveButton = true,
}: {
  showSaveButton?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 p-5 bg-white rounded-2xl shadow-sm dark:bg-gray-8">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="space-y-4">
          <Skeleton className="h-6 w-56 rounded-lg" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
          <Skeleton className="h-20 w-full rounded-lg" />
        </div>
      ))}

      {showSaveButton && (
        <div className="flex justify-end">
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      )}
    </div>
  );
}
