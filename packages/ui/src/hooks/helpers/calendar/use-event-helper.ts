"use client";

import { addToast } from "@heroui/react";
import { LangKey, localize, useI18n } from "@workspace/i18n";
import {
  CreateEventPayload,
  DisplayEvent,
  Event,
  QueryClient,
} from "@workspace/types";
import type { CustomResponse } from "@workspace/api";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const GET_EVENTS_QUERY_KEY = ["GetEvents"];

type UseEventHelperParams = {
  initialEvents: Event[];
  createEventMutation?: (
    payload: CreateEventPayload,
  ) => Promise<CustomResponse<Event>>;
  updateEventMutation?: (params: {
    id: string;
    data: Partial<CreateEventPayload>;
  }) => Promise<CustomResponse<Event>>;
  deleteEventMutation?: (id: string) => Promise<{
    success: boolean;
    message?: string;
  }>;
  queryClient?: QueryClient;
};

/**
 * Handles calendar event display, selection, day expansion, create/delete, and modals.
 * Filtering is done by the API (URL params); this hook only consumes already-filtered initialEvents.
 */
export function useEventHelper({
  initialEvents,
  createEventMutation,
  updateEventMutation,
  deleteEventMutation,
  queryClient,
}: UseEventHelperParams) {
  const { lang, locale } = useI18n();
  const toastLabelsRef = useRef(locale.common.calender.toasts);
  toastLabelsRef.current = locale.common.calender.toasts;
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [eventsList, setEventsList] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [allEvents, setAllEvents] = useState<Event[]>(initialEvents);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<string>("");
  const openModalRef = useRef<{ open: (date: string) => void }>({
    open: () => {},
  });

  const normalizeDate = useCallback((date: string | Date): string => {
    if (typeof date === "string") return date.slice(0, 10);
    const d = new Date(date);
    const yyyy = String(d.getFullYear());
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const formatEventDateTime = useCallback(
    (e: Event): string => {
      const date = e.occurrence_date
        ? new Date(e.occurrence_date)
        : new Date(e.event_date);
      const dateLocale = lang === LangKey.ARABIC ? "ar-EG" : "en-US";
      return date.toLocaleDateString(dateLocale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    [lang],
  );

  const toDisplayEvents = useCallback(
    (events: Event[]): DisplayEvent[] =>
      events.map((e) => {
        const title = localize({ lang, key: "name", object: e }) || "";
        const start = normalizeDate(
          (e as unknown as { occurrence_date?: string | Date })
            .occurrence_date ?? e.event_date,
        );
        const color = e.event_color || "#3b82f6";
        return {
          id: e.id,
          title,
          start,
          backgroundColor: color,
          borderColor: color,
          extendedProps: e as Event & { description: string },
        };
      }),
    [lang, normalizeDate],
  );

  const displayEvents = useMemo(
    () => toDisplayEvents(allEvents),
    [toDisplayEvents, allEvents],
  );

  const handleCreateEvent = useCallback(
    async (payload: CreateEventPayload) => {
      if (!createEventMutation) return;
      const response = await createEventMutation(payload);
      const labels = toastLabelsRef.current;
      addToast({
        title:
          response?.message ??
          (response?.success ? labels.success : labels.error),
        color: response?.success ? "success" : "danger",
      });
      // Optimistically update local state so the calendar reflects the new event immediately
      if (response?.success) {
        const createdEvent =
          ((response.data ?? response.results) as Event | null) ?? null;
        if (createdEvent) {
          setAllEvents((prev) => [...prev, createdEvent]);
          setEventsList((prev) => {
            const createdDate = normalizeDate(
              (createdEvent as unknown as { occurrence_date?: string | Date })
                .occurrence_date ?? createdEvent.event_date,
            );
            if (selectedDate && createdDate === selectedDate) {
              return [...prev, createdEvent];
            }
            return prev;
          });
        }
      }
      if (response?.success && queryClient) {
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: GET_EVENTS_QUERY_KEY });
          if (queryClient.refetchQueries) {
            queryClient.refetchQueries({ queryKey: GET_EVENTS_QUERY_KEY });
          }
        }, 500);
      }
    },
    [createEventMutation, queryClient, normalizeDate, selectedDate],
  );

  const handleDeleteEvent = useCallback(
    async (id: string) => {
      if (!deleteEventMutation) {
        return { success: false, message: undefined };
      }
      setAllEvents((prev) => prev.filter((e) => e.id !== id));
      setEventsList((prev) => prev.filter((e) => e.id !== id));
      setSelectedEvent((prev) => (prev?.id === id ? null : prev));

      const response = await deleteEventMutation(id);
      const labels = toastLabelsRef.current;
      addToast({
        title:
          response?.message ??
          (response?.success ? labels.success : labels.error),
        color: response?.success ? "success" : "danger",
      });
      if (queryClient) {
        queryClient.invalidateQueries({ queryKey: GET_EVENTS_QUERY_KEY });
        if (queryClient.refetchQueries) {
          queryClient.refetchQueries({ queryKey: GET_EVENTS_QUERY_KEY });
        }
      }
      return response;
    },
    [deleteEventMutation, queryClient],
  );

  const handleUpdateEvent = useCallback(
    async (id: string, payload: Partial<CreateEventPayload>) => {
      if (!updateEventMutation) {
        return { success: false, message: undefined };
      }

      // Optimistically update local state
      setAllEvents((prev) =>
        prev.map((e) => {
          if (e.id === id) {
            // Merge the updated fields into the existing event
            return {
              ...e,
              ...payload,
              // Preserve the id and other fields that might not be in payload
            } as Event;
          }
          return e;
        }),
      );
      setEventsList((prev) =>
        prev.map((e) => {
          if (e.id === id) {
            return {
              ...e,
              ...payload,
            } as Event;
          }
          return e;
        }),
      );

      const response = await updateEventMutation({ id, data: payload });
      const labels = toastLabelsRef.current;
      addToast({
        title:
          response?.message ??
          (response?.success
            ? labels.updateSuccess ?? labels.success
            : labels.updateError ?? labels.error),
        color: response?.success ? "success" : "danger",
      });

      if (response?.success && queryClient) {
        // If the API returned the updated event, use it to update local state more accurately
        const updatedEvent =
          ((response.data ?? response.results) as Event | null) ?? null;
        if (updatedEvent) {
          setAllEvents((prev) =>
            prev.map((e) => (e.id === id ? updatedEvent : e)),
          );
          setEventsList((prev) =>
            prev.map((e) => (e.id === id ? updatedEvent : e)),
          );
        }

        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: GET_EVENTS_QUERY_KEY });
          if (queryClient.refetchQueries) {
            queryClient.refetchQueries({ queryKey: GET_EVENTS_QUERY_KEY });
          }
        }, 500);
      }

      return {
        success: response?.success ?? false,
        message: response?.message,
      };
    },
    [updateEventMutation, queryClient],
  );

  const handleDateClick = useCallback(
    (arg: { dateStr: string }) => {
      const clickDate = arg.dateStr.slice(0, 10);
      const dayEvents = allEvents.filter((e) => {
        const eventDay = normalizeDate(e.event_date);
        const occurrenceDay = e.occurrence_date
          ? normalizeDate(e.occurrence_date)
          : null;
        return eventDay === clickDate || occurrenceDay === clickDate;
      });
      if (selectedDate === clickDate) {
        setSelectedDate("");
        setEventsList([]);
        return;
      }
      setEventsList(dayEvents);
      setSelectedDate(clickDate);
    },
    [allEvents, normalizeDate, selectedDate],
  );

  useEffect(() => {
    if (!selectedDate) return;
    const dayEvents = allEvents.filter((e) => {
      const eventDay = normalizeDate(e.event_date);
      const occurrenceDay = e.occurrence_date
        ? normalizeDate(e.occurrence_date)
        : null;
      return eventDay === selectedDate || occurrenceDay === selectedDate;
    });
    setEventsList((prev) => {
      if (
        prev.length !== dayEvents.length ||
        prev[0]?.id !== dayEvents[0]?.id ||
        prev[prev.length - 1]?.id !== dayEvents[dayEvents.length - 1]?.id
      ) {
        return dayEvents;
      }
      return prev;
    });
  }, [allEvents, selectedDate, normalizeDate]);

  useEffect(() => {
    openModalRef.current.open = (date: string) => {
      setSelectedDateForAdd(date);
      setIsAddEventModalOpen(true);
    };
  }, []);

  const initialEventsSignature = useMemo(
    () =>
      initialEvents
        .map(
          (e) =>
            `${e.id}|${e.name_ar}|${e.name_en}|${e.event_date}|${e.event_color}|${String(e.updated_at)}|${String(e.occurrence_date)}`,
        )
        .join(";;"),
    [initialEvents],
  );

  const lastAppliedSignatureRef = useRef<string>("");

  useEffect(() => {
    if (lastAppliedSignatureRef.current === initialEventsSignature) return;
    lastAppliedSignatureRef.current = initialEventsSignature;
    setAllEvents(initialEvents);
  }, [initialEventsSignature, initialEvents]);

  return {
    selectedEvent,
    setSelectedEvent,
    eventsList,
    selectedDate,
    allEvents,
    displayEvents,
    isAddEventModalOpen,
    setIsAddEventModalOpen,
    selectedDateForAdd,
    setSelectedDateForAdd,
    openModalRef,
    handleCreateEvent,
    handleUpdateEvent,
    handleDeleteEvent,
    handleDateClick,
    normalizeDate,
    formatEventDateTime,
  };
}
