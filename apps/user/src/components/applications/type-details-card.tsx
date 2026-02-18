"use client";
import { KPIs, KPIsTrends, MainTopic, Section } from "@/components";
import { ReviewPoolItem } from "@workspace/types";
import { ClipboardCheck } from "lucide-react";
import React from "react";

export function TypeDetailsCard({ details }: { details: ReviewPoolItem }) {
  const type = details?.content_type_display;
  if (type === "kpi") {
    return (
      <div>
        <KPIs details={details} />
      </div>
    );
  } else if (type === "contentnode") {
    return (
      <div>
        <MainTopic topic={details} />
      </div>
    );
  } else if (type === "kpiWithTrends") {
    return (
      <div>
        <KPIsTrends />
      </div>
    );
  } else if (type === "Section") {
    return (
      <div>
        <Section />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl py-3 flex items-center gap-2">
        <ClipboardCheck className="size-6" fill="white" /> {type}
      </h1>
    </div>
  );
}
