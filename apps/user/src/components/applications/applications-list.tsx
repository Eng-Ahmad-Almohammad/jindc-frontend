"use client";
import { isAuthorized } from "@/auth";
import {
  ApplicationReopenModal,
  ApplicationView,
  CardTitle,
  RequestDataView,
} from "@/components";
import { matchesApplicationContentTypeFilter } from "@/constants";
import { getContentTypeObject } from "@/hooks/helpers";
import { useAuthStore } from "@/stores";
import { getPoolItemTypeIcon } from "@/utils";
import { Button, Card, CardBody, CardFooter, Skeleton } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";
import { Eye, RotateCcw } from "lucide-react";
import React, { useMemo, useState } from "react";

export function ApplicationsList({
  poolItems,
  variant,
  isPending = false,
}: {
  poolItems: ReviewPoolItem[];
  variant: "review-pool" | "assigned" | "inquiries" | "completed";
  isPending?: boolean;
}) {
  const { locale, lang } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const canReopenWorkflowInstance = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "workflow.workflowinstance.reopen_workflowinstance",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const {
    applicationView,
    applicationReopen,
    noDataSubmitted,
    noDataPicked,
    noDataInquiries,
    noDataCompleted,
  } = locale.user.applications;

  const noDataMessage =
    variant === "assigned"
      ? noDataPicked
      : variant === "inquiries"
        ? noDataInquiries
        : variant === "completed"
          ? noDataCompleted
          : noDataSubmitted;

  const [selectedItem, setSelectedItem] = useState<ReviewPoolItem | null>(null);
  const [reopenItem, setReopenItem] = useState<ReviewPoolItem | null>(null);

  if (isPending) {
    return (
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 })?.map((_, i) => (
          <Skeleton key={i} className="min-h-40 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!poolItems?.length) {
    return (
      <div className="mt-4 flex min-h-[40vh] items-center justify-center">
        <p className="text-sm text-default-500">{noDataMessage}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {poolItems?.map((item) => (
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
                        object: getContentTypeObject(
                          item.content_type_display ?? "",
                        ),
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
        ))}
      </div>

      {selectedItem &&
        matchesApplicationContentTypeFilter(
          selectedItem.content_type_display,
          "request_data_application",
        ) &&
        variant !== "inquiries" &&
        variant !== "completed" && (
          <RequestDataView
            icon={getPoolItemTypeIcon(selectedItem)}
            id={selectedItem.id}
            variant={variant}
            onClose={() => setSelectedItem(null)}
          />
        )}

      {selectedItem &&
        (variant === "inquiries" ||
          variant === "completed" ||
          !matchesApplicationContentTypeFilter(
            selectedItem.content_type_display,
            "request_data_application",
          )) && (
          <ApplicationView
            icon={getPoolItemTypeIcon(selectedItem)}
            id={selectedItem.id}
            variant={variant}
            onClose={() => setSelectedItem(null)}
          />
        )}

      {reopenItem && (
        <ApplicationReopenModal
          item={reopenItem}
          onClose={() => setReopenItem(null)}
        />
      )}
    </div>
  );
}
