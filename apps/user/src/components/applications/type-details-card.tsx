"use client";
import {
  Dashboard,
  Dataset,
  Folder,
  KPIs,
  KPIsTrends,
  MainTopic,
  Section,
  Service,
} from "@/components";
import { ReviewPoolItem } from "@workspace/types";
import { ClipboardCheck } from "lucide-react";
import React from "react";

export function TypeDetailsCard({ details }: { details: ReviewPoolItem }) {
  const type = details?.content_type_display;
  if (type === "kpi") {
    return <KPIs details={details} />;
  } else if (type === "topic") {
    return <MainTopic topic={details} />;
  } else if (type === "kpiwithtrends") {
    return <KPIsTrends details={details} />;
  } else if (type === "section") {
    return <Section details={details} />;
  } else if (type === "folder") {
    return <Folder details={details} />;
  } else if (type === "dashboard") {
    return <Dashboard details={details} />;
  } else if (type === "dataset") {
    return <Dataset details={details} />;
  } else if (type === "researcherapplication") {
    return <Service details={details} content_type_display={type} />;
  }

  return (
    <h1 className="text-xl py-3 flex items-center gap-2">
      <ClipboardCheck className="size-6" fill="white" /> {type}
    </h1>
  );
}
