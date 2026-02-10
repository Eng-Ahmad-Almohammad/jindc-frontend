"use client";

import type { LangKey, Locale } from "@workspace/i18n";
import type { Event } from "@workspace/types";
import { DayEventsPanel, EventCardRow } from "@workspace/ui";
import React, { useEffect, useRef } from "react";
import { Root, createRoot } from "react-dom/client";

type UseDayEventsPanelEffectParams = {
  selectedDate: string;
  eventsList: Event[];
  lang: LangKey;
  locale: Locale;
  readOnly: boolean;
  deleteEventMutation: (id: string) => Promise<{
    success: boolean;
    message?: string;
  }>;
  formatEventDateTime: (event: Event) => string;
  setSelectedEvent: (event: Event | null) => void;
};

/**
 * Injects and cleans up the expandable day-events panel under the clicked day cell.
 * Effect deps are only selectedDate, eventsList, lang to avoid loops from unstable locale/callbacks.
 * DOM injection runs in rAF so the calendar has painted the day cell.
 */
export function useDayEventsPanelEffect({
  selectedDate,
  eventsList,
  lang,
  locale,
  readOnly,
  deleteEventMutation,
  formatEventDateTime,
  setSelectedEvent,
}: UseDayEventsPanelEffectParams) {
  const dayEventsRootRef = useRef<Root | null>(null);

  const propsRef = useRef({
    locale,
    readOnly,
    deleteEventMutation,
    formatEventDateTime,
    setSelectedEvent,
  });

  propsRef.current = {
    locale,
    readOnly,
    deleteEventMutation,
    formatEventDateTime,
    setSelectedEvent,
  };

  useEffect(() => {
    const oldContainer = document.getElementById("day-events-container");
    if (oldContainer) {
      const rootToUnmount = dayEventsRootRef.current;
      dayEventsRootRef.current = null;
      if (rootToUnmount) {
        queueMicrotask(() => {
          rootToUnmount.unmount();
          oldContainer.remove();
        });
      } else {
        oldContainer.remove();
      }
    }
    if (!selectedDate) return;

    let cancelled = false;
    const inject = () => {
      if (cancelled) return;
      
      // Try to find day cell in both month view and week view
      const dayCell =
        document.querySelector(`[data-date="${selectedDate}"]`) ??
        document.querySelector(`.fc-daygrid-day[data-date="${selectedDate}"]`) ??
        document.querySelector(`.fc-timegrid-day[data-date="${selectedDate}"]`);
      
      if (!dayCell) return;
      
      // Check if we're in week view (timeGridWeek)
      const isWeekView = dayCell.classList.contains("fc-timegrid-day");
      
      let targetRow: HTMLTableRowElement | null = null;
      
      if (isWeekView) {
        // In week view, find the timegrid body and get its LAST row (bottom of all time slots)
        const timegridBody = dayCell.closest(".fc-timegrid-body");
        if (timegridBody) {
          const rows = timegridBody.querySelectorAll("tr");
          if (rows.length > 0) {
            targetRow = rows[rows.length - 1] as HTMLTableRowElement;
          }
        }
        // Fallback: if we can't find the timegrid body, use the clicked cell's row
        if (!targetRow) {
          targetRow = dayCell.closest("tr");
        }
      } else {
        // In month view, use the row containing the day cell
        targetRow = dayCell.closest("tr");
      }
      
      if (!targetRow) return;

      const container = document.createElement("tr");
      container.id = "day-events-container";
      const td = document.createElement("td");
      td.colSpan = 7;
      td.setAttribute("style", "padding: 8px; vertical-align: top;");
      const div = document.createElement("div");
      div.id = "day-events-wrapper";
      td.appendChild(div);
      container.appendChild(td);
      targetRow.insertAdjacentElement("afterend", container);

      const root = createRoot(div);
      dayEventsRootRef.current = root;
      const p = propsRef.current;
      root.render(
        <DayEventsPanel
          eventsList={eventsList}
          EventCardRow={(props) => (
            <EventCardRow
              event={props.event}
              onSelect={props.onSelect}
              onDelete={
                p.readOnly
                  ? undefined
                  : (p.deleteEventMutation ??
                    (async () => ({ success: true, message: "" })))
              }
              formatDateTime={props.formatDateTime}
              lang={lang}
              locale={p.locale}
              readOnly={p.readOnly}
            />
          )}
          setSelectedEvent={p.setSelectedEvent}
          formatEventDateTime={p.formatEventDateTime}
          lang={lang}
          locale={p.locale}
        />,
      );
    };

    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        inject();
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      const rootToUnmount = dayEventsRootRef.current;
      dayEventsRootRef.current = null;
      const containerEl = document.getElementById("day-events-container");
      if (rootToUnmount || containerEl) {
        queueMicrotask(() => {
          if (rootToUnmount) rootToUnmount.unmount();
          if (containerEl) containerEl.remove();
        });
      }
    };
  }, [selectedDate, eventsList, lang]);
}
