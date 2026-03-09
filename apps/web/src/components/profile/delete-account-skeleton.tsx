"use client";

import { Skeleton } from "@heroui/react";
import React from "react";

export function DeleteAccountSkeleton() {
  return (
    <div className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-6 w-48 rounded" />
      </div>

      <div className="rounded-large border border-default-200 bg-default-50 p-4 space-y-4">
        <Skeleton className="h-5 w-56 rounded" />
        <Skeleton className="h-16 w-full rounded-medium" />
        <div className="max-w-md">
          <Skeleton className="mb-2 h-4 w-28 rounded" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
        <div className="mt-4 flex justify-end gap-3">
          <Skeleton className="h-10 w-36 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
