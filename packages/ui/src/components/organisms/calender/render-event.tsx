"use client";
import type { EventContentArg } from "@fullcalendar/core";
import { Tooltip } from "@heroui/react";
import { Event } from "@workspace/types";
import { TooltipContent } from "@workspace/ui";
import React from "react";

type CalendarEventItemProps = {
  eventInfo: EventContentArg;
  onSelect?: (event: Event) => void;
};

export const RenderEvent = ({
  eventInfo,
  onSelect,
}: CalendarEventItemProps) => {
  const { event } = eventInfo;

  const bgColor = event.backgroundColor || "#3b82f6";
  const eventData = event.extendedProps as Event | undefined;

  return (
    <Tooltip
      content={eventData ? <TooltipContent event={eventData} /> : event.title}
    >
      <div
        className="text-xs px-1 py-0.5 rounded mb-1 truncate w-full cursor-pointer font-medium text-white"
        style={{ backgroundColor: bgColor }}
        onClick={() => eventData && onSelect?.(eventData)}
      >
        {event.title}
      </div>
    </Tooltip>
  );
};
