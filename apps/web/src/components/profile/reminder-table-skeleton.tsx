"use client";

import { Skeleton } from "@heroui/react";
import React from "react";

export function ReminderTableSkeleton() {
  const columns = 3;
  const skeletonRows = 3;
  return (
    <div className="min-w-[500px] rounded-large">
      <div className="flex gap-4 border-b border-default-200 bg-default-100 p-3">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-4 flex-1 rounded" />
        ))}
      </div>
      {Array.from({ length: skeletonRows }).map((_, i) => (
        <div
          key={i}
          className="flex gap-4 border-b border-default-100 p-3 last:border-b-0"
        >
          <Skeleton className="h-4 w-40 rounded" />
          <Skeleton className="h-4 w-32 rounded" />
          <Skeleton className="h-4 w-28 rounded" />
        </div>
      ))}
    </div>
  );
}

