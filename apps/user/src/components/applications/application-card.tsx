"use client";

import { isAuthorized } from "@/auth";
import { getContentTypeObject } from "@/hooks";
import { useAuthStore } from "@/stores";
import { getPoolItemTypeIcon } from "@/utils";
import { Button, Card, CardBody, CardFooter } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";
import { Eye, RotateCcw } from "lucide-react";
import React, { useMemo } from "react";

import { CardTitle } from "./card-title";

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

  const { applicationView, applicationReopen } = locale.user.applications;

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
          <div className="flex items-center gap-3">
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
