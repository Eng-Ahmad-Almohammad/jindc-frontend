import { addToast } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { CreateEventPayload, Event } from "@workspace/types";
import { DisplayEvent, QueryClient } from "@workspace/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type EventFilters = {
  search?: string;
  topic?: string;
  section?: string;
  recurrence?: string;
};

type UseEventHelperParams = {
  initialEvents: Event[];
  createEventMutation?: (payload: CreateEventPayload) => Promise<{
    success: boolean;
    message?: string;
  }>;
  deleteEventMutation?: (id: string) => Promise<{
    success: boolean;
    message?: string;
  }>;
  queryClient?: QueryClient;
};

export function useEventHelper({
  initialEvents,
  createEventMutation,
  deleteEventMutation,
  queryClient,
}: UseEventHelperParams) {
  const { lang } = useI18n();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [eventsList, setEventsList] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [allEvents, setAllEvents] = useState<Event[]>(initialEvents);
  const [displayEvents, setDisplayEvents] = useState<DisplayEvent[]>([]);
  const [filters, setFilters] = useState<EventFilters>({});
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<string>("");
  const openModalRef = useRef<{ open: (date: string) => void }>({
    open: () => {},
  });

  // Normalize date to YYYY-MM-DD (for use in displayEvents and handleDateClick)
  const normalizeDate = useCallback((date: string | Date): string => {
    if (typeof date === "string") {
      return date.slice(0, 10);
    }
    const d = new Date(date);
    // Use local date parts to avoid timezone shifting the day.
    const yyyy = String(d.getFullYear());
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  // Format date for display: "2025, تشرين الثاني 12" (Arabic) or "2025, November 12" (English)
  const formatEventDateTime = useCallback(
    (e: Event): string => {
      const date = e.occurrence_date
        ? new Date(e.occurrence_date)
        : new Date(e.event_date);
      const dateLocale = lang === "ar" ? "ar-EG" : "en-US";
      return date.toLocaleDateString(dateLocale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    [lang],
  );

  const matchesSearch = useCallback(
    (event: Event, search: string) => {
      const s = search.trim().toLowerCase();
      if (!s) return true;
      const haystack = [
        event.name_ar,
        event.name_en,
        event.description_ar,
        event.description_en,
        event.place_ar,
        event.place_en,
        event.topic?.name_ar,
        event.topic?.name_en,
        event.section?.name_ar,
        event.section?.name_en,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(s);
    },
    [],
  );

  const visibleEvents = useMemo(() => {
    let evts = allEvents;

    if (filters.search) {
      evts = evts.filter((e) => matchesSearch(e, filters.search!));
    }
    if (filters.topic) {
      evts = evts.filter((e) => String(e.topic?.id) === String(filters.topic));
    }
    if (filters.section) {
      evts = evts.filter(
        (e) => String(e.section?.id) === String(filters.section),
      );
    }
    if (filters.recurrence) {
      evts = evts.filter(
        (e) => String(e.recurrence) === String(filters.recurrence),
      );
    }

    return evts;
  }, [allEvents, filters, matchesSearch]);

  const toDisplayEvents = useCallback(
    (evts: Event[]): DisplayEvent[] =>
      evts.map((e) => {
        const title = lang === "ar" ? e.name_ar : e.name_en;
        const start = normalizeDate(
          // `occurrence_date` comes from backend; treat as string|Date defensively
          (e as unknown as { occurrence_date?: string | Date }).occurrence_date ??
            e.event_date,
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

  const handleCreateEvent = useCallback(
    async (payload: CreateEventPayload) => {
      if (!createEventMutation) return;
      const response = await createEventMutation(payload);
      addToast({
        title: response?.message ?? (response?.success ? "Success" : "Error"),
        color: response?.success ? "success" : "danger",
      });
      if (response?.success && queryClient) {
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ["GetEventsAdmin"] });
        }, 500);
      }
    },
    [createEventMutation, queryClient],
  );

  const handleDeleteEvent = useCallback(
    async (id: string) => {
      if (!deleteEventMutation) return;

      // Optimistically remove the event from local state
      setAllEvents((prev) => prev.filter((e) => e.id !== id));
      setEventsList((prev) => prev.filter((e) => e.id !== id));

      // Close the selected event if it was the deleted one
      setSelectedEvent((prev) => (prev?.id === id ? null : prev));

      const response = await deleteEventMutation(id);
      addToast({
        title: response?.message ?? (response?.success ? "Success" : "Error"),
        color: response?.success ? "success" : "danger",
      });

      if (response?.success && queryClient) {
        // Immediately invalidate and refetch to ensure consistency
        queryClient.invalidateQueries({ queryKey: ["GetEventsAdmin"] });
        // Also trigger a refetch if available
        if (queryClient.refetchQueries) {
          queryClient.refetchQueries({ queryKey: ["GetEventsAdmin"] });
        }
      } else {
        // If deletion failed, restore the event by refetching
        if (queryClient) {
          queryClient.invalidateQueries({ queryKey: ["GetEventsAdmin"] });
          if (queryClient.refetchQueries) {
            queryClient.refetchQueries({ queryKey: ["GetEventsAdmin"] });
          }
        }
      }
    },
    [deleteEventMutation, queryClient],
  );

  // Memoize the callback to prevent unnecessary re-renders
  const handleFilteredEventsChange = useCallback(
    (filteredEvents: Event[], _displayEvts?: DisplayEvent[]) => {
      setAllEvents(filteredEvents);
    },
    [],
  );

  const handleFiltersChange = useCallback((next: EventFilters) => {
    setFilters(next);
  }, []);

  const handleDateClick = useCallback(
    (arg: { dateStr: string }) => {
      const clickDate = arg.dateStr.slice(0, 10);
      const dayEvents = visibleEvents.filter((e) => {
        const eventDay = normalizeDate(e.event_date);
        const occurrenceDay = e.occurrence_date
          ? normalizeDate(e.occurrence_date)
          : null;
        return eventDay === clickDate || occurrenceDay === clickDate;
      });

      // If clicking on the same date that's already open, close it
      if (selectedDate === clickDate) {
        setSelectedDate("");
        setEventsList([]);
        return;
      }

      // Show events for the clicked date (or empty list if no events)
      setEventsList(dayEvents);
      setSelectedDate(clickDate);
    },
    [visibleEvents, normalizeDate, selectedDate],
  );

  useEffect(() => {
    if (selectedDate) {
      const dayEvents = visibleEvents.filter((e) => {
        const eventDay = normalizeDate(e.event_date);
        const occurrenceDay = e.occurrence_date
          ? normalizeDate(e.occurrence_date)
          : null;
        return eventDay === selectedDate || occurrenceDay === selectedDate;
      });
      setEventsList(dayEvents);
    }
  }, [visibleEvents, selectedDate, normalizeDate]);

  useEffect(() => {
    openModalRef.current.open = (date: string) => {
      setSelectedDateForAdd(date);
      setIsAddEventModalOpen(true);
    };
  }, []);

  useEffect(() => {
    setDisplayEvents(toDisplayEvents(visibleEvents));
  }, [toDisplayEvents, visibleEvents]);

  const updatedAts = initialEvents.map((e) => String(e.updated_at)).join("|");
  const initialEventsSignature = useMemo(
    () =>
      initialEvents
        .map(
          (e) =>
            `${e.id}|${e.name_ar}|${e.name_en}|${e.event_date}|${e.event_color}|${String(e.updated_at)}|${String(e.occurrence_date)}`,
        )
        .join(";;"),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- updatedAts needed to detect in-place edits when initialEvents reference is unchanged (React Query structural sharing)
    [initialEvents, updatedAts],
  );

  // Update allEvents when initialEvents changes (e.g., after query refetch or edit)
  useEffect(() => {
    setAllEvents(initialEvents);
  }, [initialEventsSignature, initialEvents]);

  return {
    selectedEvent,
    setSelectedEvent,
    eventsList,
    selectedDate,
    allEvents,
    displayEvents,
    filters,
    isAddEventModalOpen,
    setIsAddEventModalOpen,
    selectedDateForAdd,
    setSelectedDateForAdd,
    openModalRef,
    handleCreateEvent,
    handleDeleteEvent,
    handleDateClick,
    handleFilteredEventsChange,
    handleFiltersChange,
    normalizeDate,
    formatEventDateTime,
  };
}
