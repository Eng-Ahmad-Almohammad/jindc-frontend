"use client";
import { Input } from "@heroui/react";
import { Event } from "@workspace/types";
import { Search } from "lucide-react";
import React from "react";

type DisplayEvent = {
  id: string;
  title: string;
  start: string;
  backgroundColor: string;
  borderColor: string;
  extendedProps: Event & {
    description: string;
  };
};

export function SearchEvent({
  events,
  lang,
  normalizeDate,
  onFilteredEventsChange,
  placeholder = "Filter events by name...",
}: {
  events: Event[];
  lang: "ar" | "en";
  normalizeDate: (date: string | Date) => string;
  onFilteredEventsChange: (
    allEvents: Event[],
    displayEvents: DisplayEvent[],
  ) => void;
  placeholder?: string;
}) {
  const [filterText, setFilterText] = React.useState<string>("");

  // Filter events based on search text (keeps past and future events that match)
  const allEvents = React.useMemo(
    () =>
      events.filter(
        (event) =>
          event.name_ar.toLowerCase().includes(filterText.toLowerCase()) ||
          event.name_en.toLowerCase().includes(filterText.toLowerCase()),
      ),
    [events, filterText],
  );

  // Calendar display events: filtered by search, transformed for FullCalendar
  const displayEvents = React.useMemo(
    () =>
      allEvents.map((e) => {
        const startDate =
          e.occurrence_date != null
            ? normalizeDate(e.occurrence_date)
            : normalizeDate(e.event_date);
        return {
          id: e.id,
          title: lang === "ar" ? e.name_ar : e.name_en,
          start: startDate,
          backgroundColor: e.event_color || "#3b82f6",
          borderColor: e.event_color || "#2563eb",
          extendedProps: {
            ...e,
            description: lang === "ar" ? e.description_ar : e.description_en,
          },
        };
      }),
    [allEvents, lang, normalizeDate],
  );

  // Track previous values to avoid unnecessary updates
  const prevAllEventsRef = React.useRef<Event[] | null>(null);
  const prevDisplayEventsRef = React.useRef<DisplayEvent[] | null>(null);
  const isFirstRender = React.useRef(true);

  // Notify parent when filtered events change (only when values actually change)
  React.useEffect(() => {
    // Always update on first render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      prevAllEventsRef.current = allEvents;
      prevDisplayEventsRef.current = displayEvents;
      onFilteredEventsChange(allEvents, displayEvents);
      return;
    }

    // Compare by IDs and length to detect actual changes
    const prevAllEvents = prevAllEventsRef.current ?? [];
    const prevDisplayEvents = prevDisplayEventsRef.current ?? [];

    const allEventsIds = allEvents.map((e) => e.id).join(",");
    const prevAllEventsIds = prevAllEvents.map((e) => e.id).join(",");
    const allEventsChanged = allEventsIds !== prevAllEventsIds;

    const displayEventsIds = displayEvents.map((e) => e.id).join(",");
    const prevDisplayEventsIds = prevDisplayEvents.map((e) => e.id).join(",");
    const displayEventsChanged = displayEventsIds !== prevDisplayEventsIds;

    if (allEventsChanged || displayEventsChanged) {
      prevAllEventsRef.current = allEvents;
      prevDisplayEventsRef.current = displayEvents;
      onFilteredEventsChange(allEvents, displayEvents);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onFilteredEventsChange is stable
  }, [allEvents, displayEvents]);

  return (
    <Input
      type="text"
      placeholder={placeholder}
      value={filterText}
      startContent={<Search className="text-gray-400 h-4 w-4" />}
      onChange={(e) => setFilterText(e.target.value)}
      className="pl-10 pr-10 mb-4 max-w-md"
    />
  );
}
