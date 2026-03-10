"use client";

import { Skeleton } from "@heroui/react";
import React from "react";

export function ResetPasswordSkeleton() {
  return (
    <div className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-6 w-44 rounded" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-2 md:col-span-2">
          <Skeleton className="h-4 w-32 rounded" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="h-4 w-28 rounded" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 md:w-1/2">
        <Skeleton className="h-2 w-full rounded-full" />
      </div>

      <div className="mt-2 flex justify-end gap-3">
        <Skeleton className="h-10 w-20 rounded-lg" />
        <Skeleton className="h-10 w-16 rounded-lg" />
      </div>
    </div>
  );
}
