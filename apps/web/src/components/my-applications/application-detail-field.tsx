"use client";

import { cn } from "@heroui/react";
import React from "react";

/** Renders a labeled value cell for application detail grids. */
export function ApplicationDetailField({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-start rounded-xl border border-default-200 bg-content1/60 p-4 shadow-sm dark:border-default-100 dark:bg-content1/40",
        className,
      )}
    >
      <span className="block text-start text-xs font-semibold uppercase tracking-wide text-default-500">
        {label}
      </span>
      <div className="mt-2 min-h-5 text-start text-sm font-medium leading-relaxed text-foreground">
        {children}
      </div>
    </div>
  );
}
