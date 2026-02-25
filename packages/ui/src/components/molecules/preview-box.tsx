"use client";

import { cn } from "@workspace/ui";
import React, { ReactNode } from "react";

export function PreviewBox({
  title,
  content,
  className,
}: {
  title: string;
  content?: ReactNode | string | null;
  className?: string;
}) {
  if (!content) return null;

  return (
    <section
      className={cn("w-fit flex items-center gap-3 flex-wrap", className)}
    >
      <h3 className="text-sm font-bold">{title}</h3>
      <div className="text-xs">{content}</div>
    </section>
  );
}
