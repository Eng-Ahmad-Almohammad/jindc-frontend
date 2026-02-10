"use client";

import { addToast } from "@heroui/react";
import type { CustomResponse } from "@workspace/api";
import { localize, useI18n } from "@workspace/i18n";
import {
  CalendarEvent,
  CreateEventPayload,
  DisplayEvent,
  QueryClient,
} from "@workspace/types";
import { useCalendarContext } from "@workspace/ui";
import { formatDateWithArabicMonths } from "@workspace/utils";
import { useCallback, useEffect, useMemo, useRef } from "react";

const GET_EVENTS_QUERY_KEY = ["GetEvents"];

type UseEventHelperParams = {
  initialEvents: CalendarEvent[];
  updateEventMutation?: (params: {
    id: string;
    data: Partial<CreateEventPayload>;
  }) => Promise<CustomResponse<CalendarEvent>>;
  queryClient?: QueryClient;
};

/**
 * Handles calendar event display, selection, day expansion, create/delete, and modals.
 * Filtering is done by the API (URL params); this hook only consumes already-filtered initialEvents.
 */
export function useEventHelper({
  initialEvents,
  updateEventMutation,
  queryClient,
}: UseEventHelperParams) {
  const { lang, locale } = useI18n();
  const toastLabelsRef = useRef(locale.common.calender.toasts);

  const openModalRef = useRef<{ open: (date: string) => void }>({
    open: () => {},
  });

  toastLabelsRef.current = locale.common.calender.toasts;

  const {
    allEvents,
    eventsList,
    selectedDate,
    selectedEvent,
    setIsAddEventModalOpen,
    setSelectedDateForAdd,
    setAllEvents,
    setEventsList,
    setSelectedDate,
    setSelectedEvent,
  } = useCalendarContext();

  const normalizeDate = useCallback((date: string | Date): string => {
    if (typeof date === "string") return date.slice(0, 10);
    const d = new Date(date);
    const yyyy = String(d.getFullYear());
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const formatEventDateTime = useCallback(
    (e: CalendarEvent): string => {
      const date = e.occurrence_date
        ? new Date(e.occurrence_date)
        : new Date(e.event_date);
      return formatDateWithArabicMonths(date, lang);
    },
    [lang],
  );

  const toDisplayEvents = useCallback(
    (events: CalendarEvent[]): DisplayEvent[] =>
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
          extendedProps: e as CalendarEvent & { description: string },
        };
      }),
    [lang, normalizeDate],
  );

  const displayEvents = useMemo(
    () => toDisplayEvents(allEvents),
    [toDisplayEvents, allEvents],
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
            } as CalendarEvent;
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
            } as CalendarEvent;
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
            ? (labels.updateSuccess ?? labels.success)
            : (labels.updateError ?? labels.error)),
        color: response?.success ? "success" : "danger",
      });

      if (response?.success && queryClient) {
        // If the API returned the updated event, use it to update local state more accurately
        const updatedEvent =
          ((response.data ?? response.results) as CalendarEvent | null) ?? null;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allEvents, selectedDate, normalizeDate]);

  useEffect(() => {
    openModalRef.current.open = (date: string) => {
      setSelectedDateForAdd(date);
      setIsAddEventModalOpen(true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialEventsSignature, initialEvents]);

  return {
    selectedEvent,
    setSelectedEvent,
    eventsList,
    selectedDate,
    allEvents,
    displayEvents,
    openModalRef,
    handleUpdateEvent,
    handleDateClick,
    normalizeDate,
    formatEventDateTime,
  };
}
