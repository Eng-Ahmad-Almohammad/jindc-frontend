"use client";

import React, { ReactNode } from "react";

export function PreviewBox({
  title,
  content,
}: {
  title: string;
  content?: ReactNode | string | null;
}) {
  if (!content) return null;

  return (
    <section className="w-fit flex items-center gap-3 flex-wrap">
      <h3 className="text-sm font-bold">{title}</h3>
      <div className="text-xs">{content}</div>
    </section>
  );
}
