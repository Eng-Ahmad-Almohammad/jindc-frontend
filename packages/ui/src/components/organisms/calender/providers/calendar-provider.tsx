"use client";

import { CalendarEvent } from "@workspace/types";
import { CalendarContext, CalendarProviderProps } from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function CalendarProvider({
  children,
  baseBackendApi,
  createEvent,
  updateEvent,
  deleteEvent,
}: CalendarProviderProps) {
  const [deletionIsOpen, setDeletionIsOpen] = useState(false);
  const [deletionEventId, setDeletionEventId] = useState<string | null>(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<string>("");

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null,
  );
  const [eventsList, setEventsList] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [allEvents, setAllEvents] = useState<CalendarEvent[]>([]);

  const value = useMemo(
    () => ({
      deletionIsOpen,
      deletionEventId,
      setDeletionIsOpen,
      setDeletionEventId,
      baseBackendApi,
      isAddEventModalOpen,
      setIsAddEventModalOpen,
      selectedDateForAdd,
      setSelectedDateForAdd,
      selectedEvent,
      setSelectedEvent,
      eventsList,
      setEventsList,
      selectedDate,
      setSelectedDate,
      allEvents,
      setAllEvents,
      createEvent,
      updateEvent,
      deleteEvent,
    }),
    [
      deletionIsOpen,
      deletionEventId,
      setDeletionIsOpen,
      setDeletionEventId,
      baseBackendApi,
      isAddEventModalOpen,
      setIsAddEventModalOpen,
      selectedDateForAdd,
      setSelectedDateForAdd,
      selectedEvent,
      setSelectedEvent,
      eventsList,
      setEventsList,
      selectedDate,
      setSelectedDate,
      allEvents,
      setAllEvents,
      createEvent,
      updateEvent,
      deleteEvent,
    ],
  );

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
}
