"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { useGetEvents } from "@/hooks/queries";
import { CalendarComponent } from "@workspace/ui";
import React, { useCallback, useState } from "react";

export function CalendarPage() {
  const [dateRange, setDateRange] = useState<{
    start: Date;
    end: Date;
  }>(() => {
    // Initialize with current month
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    return { start, end };
  });

  // Format dates as ISO strings for the API
  const fromDate = dateRange.start.toISOString();
  const toDate = dateRange.end.toISOString();

  const { data: eventsResponse } = useGetEvents({
    from_date: fromDate,
    to_date: toDate,
  });

  const allEvents = eventsResponse?.data ?? [];

  // Handle date range changes from calendar navigation
  const handleDatesSet = useCallback(
    (arg: { start: Date; end: Date; startStr: string; endStr: string }) => {
      // For month view, fetch the entire month (not just visible days)
      const start = new Date(arg.start.getFullYear(), arg.start.getMonth(), 1);
      const end = new Date(
        arg.end.getFullYear(),
        arg.end.getMonth() + 1,
        0,
        23,
        59,
        59,
        999,
      );

      setDateRange({
        start,
        end,
      });
    },
    [],
  );

  return (
    <CalendarComponent
      baseBackendApi={BASE_BACKEND_API}
      events={allEvents}
      onDatesSet={handleDatesSet}
      readOnly={true}
    />
  );
}