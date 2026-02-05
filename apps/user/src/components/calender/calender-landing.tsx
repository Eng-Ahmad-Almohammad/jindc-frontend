"use client";

import { BASE_BACKEND_API } from "@/constants";
import {
  useCreateEvent,
  useDeleteEvent,
  useUpdateEvent,
} from "@/hooks/mutations";
import { useGetEventsAdmin } from "@/hooks/queries";
import { useQueryClient } from "@tanstack/react-query";
import { CreateEventPayload, Event } from "@workspace/types";
import { CalendarComponent, EventFilters } from "@workspace/ui";
import React, { useCallback, useState } from "react";

export function CalendarLanding() {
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
  const [filters, setFilters] = useState<EventFilters>({});

  // Format dates as ISO strings for the API
  const fromDate = dateRange.start.toISOString();
  const toDate = dateRange.end.toISOString();

  const { data: eventsResponse } = useGetEventsAdmin({
    from_date: fromDate,
    to_date: toDate,
    topic: filters.topic,
    // NOTE: backend param name assumed "search"
    search: filters.search,
  });
  console.log(eventsResponse);
  const { mutateAsync: createEvent } = useCreateEvent();
  const { mutateAsync: updateEventMutation } = useUpdateEvent();
  const { mutateAsync: deleteEventMutation } = useDeleteEvent();
  const queryClient = useQueryClient();
  const allEvents: Event[] = eventsResponse?.data ?? [];

  // Handle date range changes from calendar navigation
  const handleDatesSet = useCallback(
    (arg: { start: Date; end: Date; startStr: string; endStr: string }) => {
      // For month view, fetch the entire month (not just visible days)
      // FullCalendar's datesSet gives us the visible range which may include partial weeks
      // We want to fetch the full month to ensure all events are loaded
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

  const handleUpdateEvent = async (
    id: string,
    payload: Partial<CreateEventPayload>,
  ) => {
    const response = await updateEventMutation({ id, data: payload });
    return {
      success: response?.success ?? false,
      message: response?.message,
    };
  };

  const handleDeleteEvent = async (id: string) => {
    const response = await deleteEventMutation({ id });
    return {
      success: response?.success ?? false,
      message: response?.message,
    };
  };

  const queryClientAdapter = React.useMemo(
    () => ({
      invalidateQueries: (options: { queryKey: string[] }) =>
        queryClient.invalidateQueries({ queryKey: options.queryKey }),
      refetchQueries: (options: { queryKey: string[] }) =>
        queryClient.refetchQueries({ queryKey: options.queryKey }),
    }),
    [queryClient],
  );

  return (
    <CalendarComponent
      baseBackendApi={BASE_BACKEND_API}
      events={allEvents}
      createEventMutation={createEvent}
      updateEventMutation={handleUpdateEvent}
      deleteEventMutation={handleDeleteEvent}
      queryClient={queryClientAdapter}
      onDatesSet={handleDatesSet}
      onFiltersChange={handleFiltersChange}
    />
  );
}
