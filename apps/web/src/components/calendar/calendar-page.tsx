"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { WebRoutes } from "@workspace/constants";
import { useGetEvents } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import {
  Breadcrumb,
  BreadcrumbsComponent,
  CalendarComponent,
  EventFilters,
} from "@workspace/ui";
import React, { useCallback, useState } from "react";

export function CalendarPage() {
  const { locale } = useI18n();
  const [filters, setFilters] = useState<EventFilters>({});

  const { breadcrumbs } = locale.common.global;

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

  const { data: eventsResponse, isPending } = useGetEvents({
    params: {
      from_date: fromDate,
      to_date: toDate,
      topic: filters.topic,
      search: filters.search,
    },
    BASE_BACKEND_API,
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

  const handleFiltersChange = useCallback((nextFilters: EventFilters) => {
    setFilters(nextFilters);
  }, []);

  const crumbs: Breadcrumb[] = [
    {
      title: breadcrumbs?.home,
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs?.calendar,
      route: WebRoutes.STATISTICAL_CALENDAR_PAGE,
    },
  ];

  return (
    <section className="w-full flex flex-col gap-4 p-4 container mx-auto">
      <BreadcrumbsComponent crumbs={crumbs} />

      <CalendarComponent
        baseBackendApi={BASE_BACKEND_API}
        events={allEvents}
        onDatesSet={handleDatesSet}
        readOnly={true}
        isPending={isPending}
        onFiltersChange={handleFiltersChange}
      />
    </section>
  );
}
