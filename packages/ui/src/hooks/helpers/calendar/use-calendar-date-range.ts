"use client";

import { useCallback, useMemo, useRef, useState } from "react";

/**
 * Returns start/end of the week containing the given date (Sun–Sat).
 */
function getWeekRange(date: Date): { start: Date; end: Date } {
  const d = new Date(date);
  const day = d.getDay();
  const start = new Date(d);
  start.setDate(d.getDate() - day);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

/**
 * Holds calendar navigation state and derives API date range from current date + view.
 * Skips the first datesSet from FullCalendar so the initial view stays on the current month.
 */
export function useCalendarDateRange() {
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [currentView, setCurrentView] = useState<
    "dayGridMonth" | "timeGridWeek"
  >("dayGridMonth");
  const isFirstDatesSet = useRef(true);

  const dateRange = useMemo(() => {
    if (currentView === "dayGridMonth") {
      return {
        start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
        end: new Date(
          currentDate.getFullYear(),
          currentDate.getMonth() + 1,
          0,
          23,
          59,
          59,
          999,
        ),
      };
    }
    return getWeekRange(currentDate);
  }, [currentDate, currentView]);

  const onDatesSet = useCallback((arg: { start: Date; end: Date }) => {
    if (isFirstDatesSet.current) {
      isFirstDatesSet.current = false;
      return;
    }
    setCurrentDate(arg.start);
  }, []);

  return {
    currentDate,
    setCurrentDate,
    currentView,
    setCurrentView,
    dateRange,
    onDatesSet,
  };
}
