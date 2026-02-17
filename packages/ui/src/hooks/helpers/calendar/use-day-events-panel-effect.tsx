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
        document.querySelector(`td[data-date="${selectedDate}"]`) ??
        document.querySelector(
          `td.fc-daygrid-day[data-date="${selectedDate}"]`,
        ) 
      if (!dayCell) return;

      // Check if we're in week view by looking for fc-dayGridWeek-view class
      const dayGrid = dayCell.closest(".fc-daygrid");
      const isWeekView = dayGrid?.classList.contains("fc-dayGridWeek-view") ?? false;
      
      let targetRow: HTMLTableRowElement | null = null;

      if (isWeekView) {

        // In week view, find the tbody and get the last row
        const tbody = dayCell.closest("tbody");
        if (tbody) {
          const rows = tbody.querySelectorAll("tr");
          if (rows.length > 0) {
            targetRow = rows[rows.length - 1] as HTMLTableRowElement;
          }
        }
        if (!targetRow) {
          targetRow = dayCell.closest("tr");
        }
      } else {
        // In month view, just find the row containing the day cell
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
