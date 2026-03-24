"use client";

import React from "react";

export function AuditLogDetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="grid gap-1 border-b border-default-100 py-2 last:border-none md:grid-cols-[minmax(8rem,12rem)_1fr] md:gap-4">
      <span className="font-medium text-default-600">{label}</span>
      <span className="wrap-break-word text-foreground">{value}</span>
    </div>
  );
}
