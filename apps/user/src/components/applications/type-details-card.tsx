"use client";
import {
  Dashboard,
  Dataset,
  Folder,
  KPIs,
  KPIsTrends,
  MainTopic,
  Section,
} from "@/components";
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
  } else if (type === "topic") {
    return (
      <div>
        <MainTopic topic={details} />
      </div>
    );
  } else if (type === "kpiwithtrends") {
    return (
      <div>
        <KPIsTrends details={details} />
      </div>
    );
  } else if (type === "section") {
    return (
      <div>
        <Section details={details} />
      </div>
    );
  } else if (type === "folder") {
    return (
      <div>
        <Folder details={details} />
      </div>
    );
  } else if (type === "dashboard") {
    return (
      <div>
        <Dashboard details={details} />
      </div>
    );
  } else if (type === "dataset") {
    return (
      <div>
        <Dataset details={details} />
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
