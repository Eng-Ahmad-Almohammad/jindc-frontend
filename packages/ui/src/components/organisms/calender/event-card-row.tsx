"use client";

import { Button } from "@heroui/react";
import { LangKey, type Locale, localize } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import { useCalendarContext } from "@workspace/ui";
import { getMonthName } from "@workspace/utils";
import { Clock, MapPin, Pencil, Trash2 } from "lucide-react";
import React from "react";

export function EventCardRow({
  event,
  onSelect,
  formatDateTime,
  lang,
  locale,
  readOnly = false,
}: {
  event: CalendarEvent;
  onSelect: () => void;
  formatDateTime: (e: CalendarEvent) => string;
  lang: LangKey;
  locale: Locale;
  readOnly?: boolean;
}) {
  const { setDeletionIsOpen, setDeletionEventId } = useCalendarContext();

  const { aria } = locale.common.calender;
  const title = localize({ lang, key: "name", object: event });
  const place = localize({ lang, key: "place", object: event });

  const topicObject =
    (event.topic_detail as CalendarEvent["topic_detail"]) ??
    (typeof event.topic === "object" && event.topic !== null
      ? event.topic
      : null);
  const sectionObject =
    (event.section_detail as CalendarEvent["section_detail"]) ??
    (typeof event.section === "object" && event.section !== null
      ? event.section
      : null);
  const iconBg = event.event_color || "#6b7280";
  const eventDate = event.occurrence_date
    ? new Date(event.occurrence_date)
    : new Date(event.event_date);
  const dayNum = eventDate.getDate();
  const monthName = getMonthName(eventDate, lang === "ar" ? "ar" : "en");

  return (
    <div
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
            {topicObject && (
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-white bg-[#c56a5a50]">
                {localize({ lang, key: "name", object: topicObject })}
              </span>
            )}
            {sectionObject && (
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-white bg-[#84cc1650]">
                {localize({ lang, key: "name", object: sectionObject })}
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
            startContent={<Pencil className="size-5 text-white" />}
          />

          <Button
            isIconOnly
            size="sm"
            variant="solid"
            color="danger"
            aria-label={aria.delete}
            onPress={() => {
              setDeletionEventId(event.id);
              setDeletionIsOpen(true);
            }}
            startContent={<Trash2 className="size-5 text-white" />}
          />
        </div>
      )}
    </div>
  );
}
