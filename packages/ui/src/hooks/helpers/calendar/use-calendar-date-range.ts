"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { endOfWeek, startOfWeek } from "date-fns";


/**
 * Returns start/end of the week containing the given date (Sat–Fri) in UTC.
 * Uses date-fns for reliable date calculations.
 */
function getWeekRange(date: Date): { start: Date; end: Date } {
  // Use date-fns to get start of week (Saturday) and end of week (Friday)
  // weekStartsOn: 6 means Saturday
  const start = startOfWeek(date, { weekStartsOn: 6 });
  const end = endOfWeek(date, { weekStartsOn: 6 });
  // Convert to UTC to avoid timezone issues
  const startUTC = new Date(
    Date.UTC(
      start.getFullYear(),
      start.getMonth(),
      start.getDate(),
      0,
      0,
      0,
      0,
    ),
  );
  
  const endUTC = new Date(
    Date.UTC(
      end.getFullYear(),
      end.getMonth(),
      end.getDate(),
      23,
      59,
      59,
      999,
    ),
  );
  
  return { start: startUTC, end: endUTC };
}

/**
 * Holds calendar navigation state and derives API date range from current date + view.
 * Skips the first datesSet from FullCalendar so the initial view stays on the current month.
 */
export function useCalendarDateRange() {
  // Track today's date separately - this is the "active" date we want to show
  const [todayDate] = useState<Date>(() => new Date());
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [currentView, setCurrentView] = useState<
    "dayGridMonth" | "timeGridWeek"
  >("dayGridMonth");
  const isFirstDatesSet = useRef(true);

  const dateRange = useMemo(() => {
    // Always calculate from currentDate and currentView
    // This ensures correct range when switching views
    // Note: Backend includes from_date and excludes to_date
    // from_date must be exact, to_date must be increased by 1 day
    // Use UTC dates to avoid timezone conversion issues
    if (currentView === "dayGridMonth") {
      // Create start date in UTC to avoid timezone shifts
      // e.g., Feb 1 should be 2026-02-01T00:00:00.000Z, not 2026-01-31T21:00:00.000Z
      const startDate = new Date(
        Date.UTC(currentDate.getFullYear(), currentDate.getMonth(), 1, 0, 0, 0, 0)
      );
      
      // Get last day of month and add 1 day for to_date
      const lastDayOfMonth = new Date(
        Date.UTC(
          currentDate.getFullYear(),
          currentDate.getMonth() + 1,
          0,
          23,
          59,
          59,
          999,
        )
      );
      // Add one day to to_date (backend excludes to_date)
      // e.g., if month ends on 31/12, send 1/1 of next year
      const endDate = new Date(lastDayOfMonth);
      endDate.setUTCDate(endDate.getUTCDate() + 1);
      
      return {
        start: startDate,
        end: endDate,
      };
    }
    // For week view, use currentDate to calculate the week
    // This ensures the date range updates when navigating weeks
    const weekRange = getWeekRange(currentDate);
    
    // from_date is exact (no adjustment) - already in UTC from getWeekRange
    const startDate = weekRange.start;
    
    // Add one day to to_date (backend excludes to_date)
    const endDate = new Date(weekRange.end);
    endDate.setUTCDate(endDate.getUTCDate() + 1);
    
    return {
      start: startDate,
      end: endDate,
    };
  }, [currentDate, currentView]);

  const onDatesSet = useCallback((arg: { start: Date; end: Date; view: { type: string } }) => {
    if (isFirstDatesSet.current) {
      isFirstDatesSet.current = false;
      return;
    }
    // Update currentDate from FullCalendar's datesSet
    // For month view, this will be the start of the month
    // For week view, this will be the start of the week
    setCurrentDate(arg.start);
  }, []);

  // When view changes, we calculate immediately
  // For week view, we use todayDate to show the week containing today
  const setCurrentViewWithReset = useCallback(
    (view: "dayGridMonth" | "timeGridWeek") => {
      setCurrentView(view);
      // If switching to week view, ensure currentDate is set to today
      // so FullCalendar shows the week containing today (not the month start)
      if (view === "timeGridWeek") {
        setCurrentDate(new Date(todayDate));
      }
    },
    [todayDate],
  );

  return {
    currentDate,
    setCurrentDate,
    currentView,
    setCurrentView: setCurrentViewWithReset,
    dateRange,
    onDatesSet,
  };
}
