"use client";
import {
  Dashboard,
  Dataset,
  Folder,
  KPIs,
  KPIsTrends,
  MainTopic,
  RequestData,
  Section,
  Service,
} from "@/components";
import { ApplicationNotesSchema } from "@/schemas";
import type {
  ReviewPoolAvailableAction,
  ReviewPoolItem,
} from "@workspace/types";
import { ClipboardCheck } from "lucide-react";
import React from "react";
import type { Control } from "react-hook-form";

export function TypeDetailsCard({
  details,
  actions,
  formControl,
}: {
  details: ReviewPoolItem;
  actions?: ReviewPoolAvailableAction[];
  formControl?: Control<ApplicationNotesSchema>;
}) {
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
  } else if (
    type === "researcherapplication" ||
    type === "researcher_application"
  ) {
    return <Service details={details} content_type_display={type} />;
  } else if (
    type === "requestdataapplication" ||
    type === "request_data_application"
  ) {
    const capabilities =
      actions?.flatMap((action) => action.payload_capabilities ?? []) ?? [];

    const hasCapability = (capability: string) =>
      capabilities.some(
        (c) => typeof c === "string" && c.trim() === capability,
      );

    const canChangeDirectorate = hasCapability("can_change_directorate");
    const canSubmitDepartment = hasCapability("can_submit_department");
    const canSubmitOutput = hasCapability("can_submit_output");

    return (
      <RequestData
        details={details}
        canChangeDirectorate={canChangeDirectorate}
        canSubmitDepartment={canSubmitDepartment}
        canSubmitOutput={canSubmitOutput}
        formControl={formControl}
      />
    );
  }

  return (
    <h1 className="text-xl py-3 flex items-center gap-2">
      <ClipboardCheck className="size-6" fill="white" /> {type}
    </h1>
  );
}
