"use client";

import { isAuditLogHexColorString } from "@/utils";
import { getLucideIconComponent } from "@workspace/utils";
import React from "react";

export function AuditLogTableCellValue({
  value,
  rowKey,
}: {
  value: string;
  /** Object field name; when it matches `icon` (case-insensitive), `value` is resolved via `getLucideIconComponent`. */
  rowKey?: string;
}) {
  const trimmed = value.trim();

  if (rowKey?.toLowerCase() === "icon") {
    const LucideIcon = getLucideIconComponent(trimmed);
    if (LucideIcon) {
      return (
        <span
          className="inline-flex justify-center"
          title={trimmed}
          aria-label={trimmed}
        >
          <LucideIcon className="size-6 shrink-0 text-foreground" aria-hidden />
        </span>
      );
    }
    return (
      <pre className="mx-auto max-h-48 max-w-full overflow-auto whitespace-pre-wrap break-all text-center text-sm font-sans">
        {value || "—"}
      </pre>
    );
  }

  if (rowKey?.toLowerCase() === "image" && trimmed && trimmed !== "—") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- dynamic audit-log image URLs are not compatible with next/image constraints
      <img
        src={trimmed}
        alt="image"
        className="mx-auto max-h-48 max-w-full rounded-lg object-contain"
      />
    );
  }

  if (isAuditLogHexColorString(value)) {
    return (
      <div
        className="mx-auto size-5 rounded-full"
        style={{ backgroundColor: trimmed }}
        title={trimmed}
        role="img"
        aria-label={trimmed}
      />
    );
  }

  return (
    <pre className="mx-auto max-h-48 max-w-full overflow-auto whitespace-pre-wrap break-all text-center text-sm font-sans">
      {value}
    </pre>
  );
}
