"use client";
import { ApplicationView } from "@/components";
import { getContentTypeObject } from "@/hooks/helpers";
import { Button, Card, CardBody, CardFooter, Skeleton } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";
import {
  BookOpen,
  ChartLine,
  Eye,
  Folder,
  LayoutDashboard,
} from "lucide-react";
import React, { useState } from "react";

const TYPE_ICON_CLASS =
  "size-5 h-10 w-10 p-2 flex items-center justify-center rounded-xl text-white shrink-0";

function getTypeIcon(item: ReviewPoolItem) {
  switch (item.content_type_display) {
    case "kpi":
    case "kpiwithtrends":
      return <ChartLine className={`${TYPE_ICON_CLASS} bg-primary`} />;
    case "dashboard":
    case "dataset":
      return <LayoutDashboard className={`${TYPE_ICON_CLASS} bg-orange-1`} />;
    case "topic":
      return <BookOpen className={`${TYPE_ICON_CLASS} bg-gray-1`} />;
    case "section":
    case "folder":
      return <Folder className={`${TYPE_ICON_CLASS} bg-green-1`} />;
    default:
      return <ChartLine className={`${TYPE_ICON_CLASS} bg-green-3`} />;
  }
}

/** Object shape for localize name (content_name_* → name_*). */
function toNameObject(item: ReviewPoolItem) {
  return {
    name_en: item.content_name_en ?? "",
    name_ar: item.content_name_ar ?? "",
  };
}

export function ApplicationsList({
  poolItems,
  variant,
  isPending = false,
}: {
  poolItems: ReviewPoolItem[];
  variant: "review-pool" | "assigned";
  isPending?: boolean;
}) {
  const { locale, lang } = useI18n();
  const { applicationView } = locale.user.applications;

  const [selectedItem, setSelectedItem] = useState<ReviewPoolItem | null>(null);

  if (isPending) {
    return (
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="min-h-40 rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {poolItems.map((item) => (
          <Card
            key={item.id}
            className="rounded-2xl shadow-sm border border-default-200"
          >
            <CardBody className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {getTypeIcon(item)}
                  <div className="flex item-start flex-col gap-1">
                    <span className="font-bold text-start text-base text-foreground">
                      {localize({
                        key: "name",
                        lang,
                        object: toNameObject(item),
                      })}
                    </span>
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

            <CardFooter className="flex items-center justify-end border-t border-default-100 pt-3">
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
            </CardFooter>
          </Card>
        ))}
      </div>
      {selectedItem && (
        <ApplicationView
          icon={getTypeIcon(selectedItem)}
          id={selectedItem.id}
          variant={variant}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
