"use client";

import type { EventContentArg } from "@fullcalendar/core";
import type { DatesSetArg } from "@fullcalendar/core";
import arLocale from "@fullcalendar/core/locales/ar";
import enLocale from "@fullcalendar/core/locales/en-gb";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { Spinner } from "@heroui/react";
import type { DisplayEvent } from "@workspace/types";
import React, { useEffect } from "react";

type CalendarGridProps = {
  calendarRef: React.RefObject<FullCalendar | null>;
  initialDate: Date;
  isPending: boolean;
  displayEvents: DisplayEvent[];
  handleDateClick: (arg: { dateStr: string }) => void;
  renderEventContent: (eventInfo: EventContentArg) => React.ReactNode;
  dayCellDidMount: (arg: { date: Date; el: HTMLElement }) => void;
  onDatesSet: (arg: DatesSetArg) => void;
  todayLabel: string;
  monthLabel: string;
  weekLabel: string;
  lang: "ar" | "en";
  readOnly?: boolean;
};

/**
 * Renders the FullCalendar grid with a loading overlay.
 * All calendar config and locale is contained here.
 */
export function CalendarGrid({
  calendarRef,
  initialDate,
  isPending,
  displayEvents,
  handleDateClick,
  renderEventContent,
  dayCellDidMount,
  onDatesSet,
  todayLabel,
  monthLabel,
  weekLabel,
  lang,
}: CalendarGridProps) {
  // Set fixed height for all calendar day cells
  useEffect(() => {
    const styleId = "calendar-cell-height";
    let styleElement = document.getElementById(styleId) as HTMLStyleElement;

    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = `
      .fc-daygrid-day,
      .fc-daygrid-day-frame {
        min-height: 150px !important;
        height: 150px !important;
      }
      .fc-daygrid-day-events {
        min-height: 0;
      }
    `;

    return () => {
      // Cleanup on unmount
      const existingStyle = document.getElementById(styleId);
      if (existingStyle) {
        existingStyle.remove();
      }
    };
  }, []);

  return (
    <div className="relative rounded-xl overflow-hidden border border-gray-200">
      {isPending && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
          <Spinner color="primary" size="lg" />
        </div>
      )}
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        initialDate={initialDate}
        locale={lang === "ar" ? arLocale : enLocale}
        headerToolbar={false}
        buttonText={{ today: todayLabel }}
        views={{
          dayGridMonth: {
            buttonText: monthLabel,
            dayMaxEvents: 3,
            showNonCurrentDates: false, // Show dates from adjacent months
          },
          // Always use dayGridWeek to show week days without hour grid
          dayGridWeek: {
            buttonText: weekLabel,
            dayMaxEvents: 3, // Limit to 3 events per day, show "+X more" for additional events
          },
        }}
        events={displayEvents}
        dateClick={handleDateClick}
        eventContent={renderEventContent}
        dayCellDidMount={dayCellDidMount}
        datesSet={onDatesSet}
        height="auto"
        editable={false}
        selectable={false}
      />
    </div>
  );
}
