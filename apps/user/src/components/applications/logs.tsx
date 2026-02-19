"use client";

import { useGetLogs } from "@/hooks";
import { Button, Skeleton } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import type { WorkflowAuditLogContentType } from "@workspace/types";
import type { WorkflowAuditLogEntry } from "@workspace/types";
import { format } from "date-fns";
import { RefreshCw, User } from "lucide-react";
import React from "react";

const AUDIT_LOG_DOT_COLORS: Record<string, string> = {
  workflow_started: "bg-success",
  assigned: "bg-secondary",
  released: "bg-default-400",
  step_completed: "bg-secondary",
  step_started: "bg-primary",
  step_failed: "bg-danger",
  note_added: "bg-warning",
  return_to_submitter: "bg-warning",
};

function getDotClassName(actionType: string): string {
  return AUDIT_LOG_DOT_COLORS[actionType] ?? "bg-default-400";
}

function getActionLabel(
  entry: WorkflowAuditLogEntry,
  labels: Record<string, string>,
  lang: "en" | "ar",
): string {
  if (
    entry.action_type === "step_completed" &&
    (entry.action_name_ar ?? entry.action_name_en)
  ) {
    return lang === "ar"
      ? (entry.action_name_ar ?? entry.action_name_en ?? "")
      : (entry.action_name_en ?? entry.action_name_ar ?? "");
  }
  return (
    labels[entry.action_type] ?? entry.action_type_display ?? entry.action_type
  );
}

export function Logs({
  content_type_display,
  object_id,
}: {
  content_type_display: string;
  object_id: string;
}) {
  const { locale, lang } = useI18n();
  const { logs: title, auditLogActions } = locale.user.applications;
  const normalizedContentType = String(
    content_type_display ?? "",
  ).toLowerCase() as WorkflowAuditLogContentType;
  const { data, isPending, isRefetching, refetch } = useGetLogs({
    content_type: normalizedContentType,
    object_id,
  });
  console.log("data", data);

  const auditLogs = data?.data?.audit_logs ?? [];
  const hasLogs = auditLogs.length > 0;

  if (!content_type_display || !object_id) {
    return null;
  }

  return (
    <div className="border-t border-default-200 pt-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <Button
          isIconOnly
          size="sm"
          variant="light"
          aria-label="Refresh logs"
          isDisabled={isPending}
          isLoading={isRefetching}
          onPress={() => refetch()}
        >
          <RefreshCw className="size-4" aria-hidden />
        </Button>
      </div>

      {isPending ? (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full rounded-xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
      ) : !hasLogs ? (
        <p className="text-sm text-default-500">No actions yet.</p>
      ) : (
        <div className="relative flex flex-col gap-0">
          {/* Vertical line (right side in RTL) */}
          <div
            className="absolute top-0 bottom-0 w-px bg-default-200 end-[11px] rtl:end-auto rtl:start-[11px]"
            aria-hidden
          />
          {auditLogs.map((entry) => (
            <div
              key={entry.id}
              className="relative flex gap-4 py-4 ps-0 pe-8 rtl:pe-0 rtl:ps-8"
            >
              {/* Dot on timeline */}
              <div
                className={`absolute top-6 size-[22px] shrink-0 rounded-full border-2 border-background ${getDotClassName(entry.action_type)} end-0 rtl:end-auto rtl:start-0`}
                aria-hidden
              />
              {/* Card content */}
              <div className="min-w-0 flex-1 rounded-xl bg-default-100 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="order-1 text-xs text-default-500 rtl:order-2">
                    {format(new Date(entry.timestamp), "HH:mm yyyy-MM-dd")}
                  </span>
                  <span className="order-2 font-semibold text-foreground rtl:order-1">
                    {getActionLabel(entry, auditLogActions, lang)}
                  </span>
                </div>
                {entry.notes?.trim() ? (
                  <p className="mt-2 text-sm text-default-600">
                    <span
                      className="me-1 font-serif text-default-500"
                      aria-hidden
                    ></span>
                    {entry.notes}
                  </p>
                ) : null}
                {entry.actor_name ? (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-default-500">
                    <User className="size-3.5 shrink-0" aria-hidden />
                    {entry.actor_name}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
