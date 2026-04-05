"use client";
import {
  ApplicationReopenModal,
  ApplicationView,
  RequestDataView,
} from "@/components";
import { ApplicationCard } from "@/components";
import { matchesApplicationContentTypeFilter } from "@/constants";
import { getPoolItemTypeIcon } from "@/utils";
import { Skeleton } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";
import React, { useState } from "react";

export function ApplicationsList({
  poolItems,
  variant,
  isPending = false,
}: {
  poolItems: ReviewPoolItem[];
  variant: "review-pool" | "assigned" | "inquiries" | "completed";
  isPending?: boolean;
}) {
  const { locale } = useI18n();

  const { noDataSubmitted, noDataPicked, noDataInquiries, noDataCompleted } =
    locale.user.applications;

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

  const hasItems = (poolItems?.length ?? 0) > 0;

  return (
    <div>
      {hasItems ? (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {poolItems.map((item) => (
            <ApplicationCard
              key={item.id}
              item={item}
              setSelectedItem={setSelectedItem}
              setReopenItem={setReopenItem}
              variant={variant}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex min-h-[40vh] items-center justify-center">
          <p className="text-sm text-default-500">{noDataMessage}</p>
        </div>
      )}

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
