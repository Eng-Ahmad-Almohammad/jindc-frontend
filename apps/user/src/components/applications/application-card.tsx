"use client";

import { isAuthorized } from "@/auth";
import { CardTitle } from "@/components";
import { getContentTypeObject } from "@/hooks";
import { useAuthStore } from "@/stores";
import { getPoolItemTypeIcon } from "@/utils";
import { Button, Card, CardBody, CardFooter, Chip } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";
import { Eye, RotateCcw } from "lucide-react";
import React, { useMemo } from "react";

const WORKFLOW_INSTANCE_STATUS_CHIP_COLORS: Record<
  string,
  "default" | "primary" | "success" | "warning" | "danger"
> = {
  open: "primary",
  active: "primary",
  submitted: "primary",
  closed: "success",
  completed: "success",
  cancelled: "danger",
  failed: "danger",
  rejected: "danger",
  draft: "warning",
  paused: "warning",
};

export function ApplicationCard({
  item,
  setSelectedItem,
  setReopenItem,
  variant,
}: {
  item: ReviewPoolItem;
  setSelectedItem: (item: ReviewPoolItem) => void;
  setReopenItem: (item: ReviewPoolItem) => void;
  variant: "review-pool" | "assigned" | "inquiries" | "completed";
}) {
  const { lang, locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const { applicationView, applicationReopen, workflowInstanceStatuses } =
    locale.user.applications;

  const statusChipLabel = useMemo(() => {
    if (!item.status) return null;
    const key = item.status.toLowerCase();
    const mapped =
      workflowInstanceStatuses[key as keyof typeof workflowInstanceStatuses];
    return mapped ?? item.status;
  }, [item.status, workflowInstanceStatuses]);

  const statusChipColor =
    item.status != null
      ? (WORKFLOW_INSTANCE_STATUS_CHIP_COLORS[item.status.toLowerCase()] ??
        "default")
      : "default";

  const canReopenWorkflowInstance = useMemo(
    () =>
      isAuthorized({
        permissions: ["workflow.workflowinstance.reopen_workflowinstance"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  return (
    <Card
      key={item.id}
      className="rounded-2xl shadow-sm border border-default-200"
    >
      <CardBody className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {getPoolItemTypeIcon(item)}
            <div className="flex item-start flex-col gap-1">
              <CardTitle item={item} />

              <span className="text-xs w-fit px-2 p-1 rounded-full text-start bg-orange-1-50 text-orange-1 font-medium">
                {localize({
                  key: "name",
                  lang,
                  object: getContentTypeObject(item.content_type_display ?? ""),
                })}
              </span>
            </div>
          </div>

          {variant === "completed" && statusChipLabel ? (
            <Chip
              size="sm"
              variant="flat"
              color={statusChipColor}
              className="shrink-0"
              aria-label={`${locale.user.applications.applicationStatus}: ${statusChipLabel}`}
            >
              {statusChipLabel}
            </Chip>
          ) : null}
        </div>
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2 border-t border-default-100 pt-3">
        <Button
          size="sm"
          radius="md"
          color="primary"
          variant="solid"
          startContent={<Eye className="h-4 w-4" />}
          onPress={() => setSelectedItem(item)}
        >
          {applicationView}
        </Button>

        {variant === "completed" && canReopenWorkflowInstance && (
          <Button
            size="sm"
            radius="md"
            color="default"
            variant="bordered"
            startContent={<RotateCcw className="h-4 w-4" />}
            onPress={() => setReopenItem(item)}
          >
            {applicationReopen}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
