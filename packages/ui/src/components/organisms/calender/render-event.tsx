"use client";
import type { EventContentArg } from "@fullcalendar/core";
import { Tooltip } from "@heroui/react";
import { CalendarEvent } from "@workspace/types";
import { TooltipContent } from "@workspace/ui";
import React from "react";

type CalendarEventItemProps = {
  eventInfo: EventContentArg;
  onSelect?: (event: CalendarEvent) => void;
  readOnly?: boolean;
};

export const RenderEvent = ({
  eventInfo,
  onSelect,
  readOnly = false,
}: CalendarEventItemProps) => {
  const { event } = eventInfo;

  const bgColor = event.backgroundColor || "#3b82f6";
  const eventData = event.extendedProps as CalendarEvent | undefined;

  return (
    <Tooltip
      content={eventData ? <TooltipContent event={eventData} /> : event.title}
      delay={700}
      closeDelay={200}
    >
      <div
        className={`text-xs px-1 py-0.5 rounded mb-1 truncate w-full font-medium text-white ${readOnly ? "cursor-default" : "cursor-pointer"}`}
        style={{ backgroundColor: bgColor }}
        onClick={() => {
          if (readOnly) return;
          if (eventData) {
            onSelect?.(eventData);
          }
        }}
      >
        {event.title}
      </div>
    </Tooltip>
  );
};
