"use client";

import { Button } from "@heroui/react";
import { addToast } from "@heroui/react";
import { LangKey, type Locale, localize } from "@workspace/i18n";
import { Event } from "@workspace/types";
import { Clock, MapPin, Pencil, Trash2 } from "lucide-react";
import React from "react";

export function EventCardRow({
  event,
  onSelect,
  onDelete,
  formatDateTime,
  lang,
  locale,
  readOnly = false,
}: {
  event: Event;
  onSelect: () => void;
  onDelete?: (id: string) => Promise<{
    success: boolean;
    message?: string;
  }>;
  formatDateTime: (e: Event) => string;
  lang: LangKey;
  locale: Locale;
  readOnly?: boolean;
}) {
  const { deleteConfirm, toasts, aria } = locale.common.calender;

  const handleDelete = async () => {
    if (!onDelete) return;

    const confirmed = window.confirm(deleteConfirm);

    if (!confirmed) return;

    try {
      const response = await onDelete(event.id);
      if (response?.success) {
        addToast({
          title: response?.message ?? toasts.deleteSuccess,
          color: "success",
        });
      }
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  const title = localize({ lang, key: "name", object: event });
  const place = localize({ lang, key: "place", object: event });
  const iconBg = event.event_color || "#6b7280";
  const eventDate = event.occurrence_date
    ? new Date(event.occurrence_date)
    : new Date(event.event_date);
  const dayNum = eventDate.getDate();
  const monthName = eventDate.toLocaleDateString(
    lang === "ar" ? "ar" : "en-US",
    { month: "long" },
  );
  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(k) => k.key === "Enter" && onSelect()}
      className={`flex items-center justify-between gap-4 w-full p-4  bg-white transition-colors cursor-pointer ${lang === "ar" ? "text-right" : "text-left"}`}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex shrink-0 w-16 h-16 rounded-lg flex-col items-center justify-center gap-0 overflow-hidden"
          style={{ backgroundColor: iconBg }}
        >
          <span className="text-medium font-bold leading-tight text-white">
            {dayNum}
          </span>
          <span className="text-small font-bold leading-tight text-white">
            {monthName}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap gap-2 mb-1">
            {event.topic && (
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-white bg-[#c56a5a50]">
                {localize({ lang, key: "name", object: event.topic })}
              </span>
            )}
            {event.section && (
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-white bg-[#84cc1650]">
                {localize({ lang, key: "name", object: event.section })}
              </span>
            )}
          </div>
          <h3 className="font-bold text-gray-800 text-base mt-1">{title}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
            <Clock className="size-4 shrink-0" />
            <span>{formatDateTime(event)}</span>
          </div>
          {place && (
            <div className="flex items-center gap-2 text-sm text-gray-600 mt-0.5">
              <MapPin className="size-4 shrink-0" />
              <span>{place}</span>
            </div>
          )}
        </div>
      </div>

      {!readOnly && (
        <div className="flex items-center gap-2">
          <Button
            isIconOnly
            size="sm"
            variant="solid"
            color="warning"
            aria-label={aria.edit}
            onPress={onSelect}
          >
            <Pencil className="size-5 text-white" />
          </Button>

          <Button
            isIconOnly
            size="sm"
            variant="solid"
            color="danger"
            aria-label={aria.delete}
            onPress={handleDelete}
          >
            <Trash2 className="size-5 text-white" />
          </Button>
        </div>
      )}
    </div>
  );
}
