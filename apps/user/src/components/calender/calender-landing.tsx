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
import { CalendarComponent } from "@workspace/ui";
import React from "react";

export function CalendarLanding() {
  const { data: eventsResponse } = useGetEventsAdmin();
  const { mutateAsync: createEvent } = useCreateEvent();
  const { mutateAsync: updateEventMutation } = useUpdateEvent();
  const { mutateAsync: deleteEventMutation } = useDeleteEvent();
  const queryClient = useQueryClient();
  const allEvents: Event[] = eventsResponse?.data ?? [];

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
    />
  );
}
