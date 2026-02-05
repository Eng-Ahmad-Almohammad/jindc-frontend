"use client";

import { useEffect, useRef } from "react";
import type { ReactElement } from "react";
import { Root, createRoot } from "react-dom/client";

type UseDayEventsPanelProps = {
  selectedDate: string | null;
  renderPanel: () => ReactElement;
  dependencies: unknown[];
};

export function useDayEventsPanel({
  selectedDate,
  renderPanel,
  dependencies,
}: UseDayEventsPanelProps) {
  const dayEventsRootRef = useRef<Root | null>(null);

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

    const dayCell = document.querySelector(`[data-date="${selectedDate}"]`);
    if (!dayCell) return;

    const row = dayCell.closest("tr");
    if (!row) return;

    const container = document.createElement("tr");
    container.id = "day-events-container";
    const td = document.createElement("td");
    td.colSpan = 7;
    td.setAttribute("style", "padding: 8px; vertical-align: top;");
    const div = document.createElement("div");
    div.id = "day-events-wrapper";
    td.appendChild(div);
    container.appendChild(td);
    row.insertAdjacentElement("afterend", container);

    const root = createRoot(div);
    dayEventsRootRef.current = root;
    root.render(renderPanel());

    return () => {
      const rootToUnmount = dayEventsRootRef.current;
      dayEventsRootRef.current = null;
      const container = document.getElementById("day-events-container");
      if (rootToUnmount || container) {
        queueMicrotask(() => {
          if (rootToUnmount) rootToUnmount.unmount();
          if (container) container.remove();
        });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, renderPanel, ...dependencies]);
}
