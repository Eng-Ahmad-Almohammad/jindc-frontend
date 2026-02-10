"use client";

import { useEffect, useState } from "react";

/**
 * Finds/injects the table row under the selected day cell and returns
 * a container element suitable for rendering the DayEventsPanel via a React portal.
 * The portal will still live in the original React root, so all context (including
 * CalendarProvider) remains available.
 */
export function useDayEventsPanelEffect(selectedDate: string) {
  const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const oldContainer = document.getElementById("day-events-container");
    if (oldContainer) {
      oldContainer.remove();
      setContainerEl(null);
    }

    if (!selectedDate) {
      return;
    }

    let cancelled = false;

    const inject = () => {
      if (cancelled) return;

      const dayCell =
        document.querySelector(`[data-date="${selectedDate}"]`) ??
        document.querySelector(
          `.fc-daygrid-day[data-date="${selectedDate}"]`,
        ) ??
        document.querySelector(`.fc-timegrid-day[data-date="${selectedDate}"]`);

      if (!dayCell) return;

      const isWeekView = dayCell.classList.contains("fc-timegrid-day");

      let targetRow: HTMLTableRowElement | null = null;

      if (isWeekView) {
        const timegridBody = dayCell.closest(".fc-timegrid-body");
        if (timegridBody) {
          const rows = timegridBody.querySelectorAll("tr");
          if (rows.length > 0) {
            targetRow = rows[rows.length - 1] as HTMLTableRowElement;
          }
        }
        if (!targetRow) {
          targetRow = dayCell.closest("tr");
        }
      } else {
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

      setContainerEl(div);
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
      const container = document.getElementById("day-events-container");
      if (container) {
        queueMicrotask(() => {
          container.remove();
        });
      }
      setContainerEl(null);
    };
  }, [selectedDate]);

  return containerEl;
}
