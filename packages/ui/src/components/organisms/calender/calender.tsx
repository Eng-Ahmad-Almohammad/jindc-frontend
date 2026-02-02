"use client";

/* eslint-disable react/prop-types -- Props typed with TypeScript (Event, eventInfo) */
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { Accordion, AccordionItem, Button, Input } from "@heroui/react";
import Tippy from "@tippyjs/react";
import { useI18n } from "@workspace/i18n";
import { Event } from "@workspace/types";
import { AddEventModal, EditEventModal } from "@workspace/ui";
import { TippyComponent } from "@workspace/ui";
import { format } from "date-fns";
import { Clock, MapPin, Pencil, Search, X } from "lucide-react";
import React from "react";
import { useEffect, useRef, useState } from "react";
import { Root, createRoot } from "react-dom/client";
import "tippy.js/animations/scale.css";
import "tippy.js/dist/tippy.css";

export function CalendarComponent({ events }: { events: Event[] }) {
  const { lang } = useI18n();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [eventsList, setEventsList] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [filterText, setFilterText] = useState<string>("");
  const calendarRef = useRef<FullCalendar>(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<string>("");
  // Use ref to access state setter in DOM callbacks
  const openModalRef = useRef<{ open: (date: string) => void }>({
    open: () => {},
  });
  const dayEventsRootRef = useRef<Root | null>(null);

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

  // Normalize date to YYYY-MM-DD (for use in displayEvents and handleDateClick)
  const normalizeDate = (date: string | Date): string => {
    if (typeof date === "string") {
      return date.slice(0, 10);
    }
    const d = new Date(date);
    return d.toISOString().slice(0, 10);
  };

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
    [allEvents, lang],
  );

  const handleDateClick = (arg: { dateStr: string }) => {
    const clickDate = arg.dateStr.slice(0, 10);
    const dayEvents = allEvents.filter((e) => {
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
  };

  // Format date for display: "2025, تشرين الثاني 12" (Arabic) or "2025, November 12" (English)
  const formatEventDateTime = (e: Event): string => {
    const date = e.occurrence_date
      ? new Date(e.occurrence_date)
      : new Date(e.event_date);
    return format(date, "yyyy, MMMM d");
  };

  // Expand events under the clicked day row (inject row + render React panel)
  useEffect(() => {
    const oldContainer = document.getElementById("day-events-container");
    if (oldContainer) {
      const wrapper = oldContainer.querySelector("#day-events-wrapper");
      if (wrapper && dayEventsRootRef.current) {
        dayEventsRootRef.current.unmount();
        dayEventsRootRef.current = null;
      }
      oldContainer.remove();
    }

    if (!selectedDate) return;

    const dayCell = document.querySelector(`[data-date="${selectedDate}"]`);
    if (!dayCell) return;

    const row = dayCell.closest("tr");
    if (!row) return;

    const container = document.createElement("tr");
    container.id = "day-events-container";
    const td = document.createElement("td");
    td.colSpan = 7;
    td.setAttribute("style", "padding: 8px; vertical-align: top;");
    const div = document.createElement("div");
    div.id = "day-events-wrapper";
    td.appendChild(div);
    container.appendChild(td);
    row.insertAdjacentElement("afterend", container);

    const EventCardRow = ({
      event,
      onSelect,
      formatDateTime,
    }: {
      event: Event;
      onSelect: () => void;
      formatDateTime: (e: Event) => string;
    }) => {
      const title = lang === "ar" ? event.name_ar : event.name_en;
      const place = lang === "ar" ? event.place_ar : event.place_en;
      const iconBg = event.event_color || "#6b7280";
      const eventDate = event.occurrence_date
        ? new Date(event.occurrence_date)
        : new Date(event.event_date);
      const dayNum = eventDate.getDate();
      const monthName = eventDate.toLocaleDateString(
        lang === "ar" ? "ar" : "en-US",
        { month: "long" },
      );
      return (
        <div
          role="button"
          tabIndex={0}
          onKeyDown={(k) => k.key === "Enter" && onSelect()}
          className="flex items-center justify-between gap-4 w-full p-4  bg-white transition-colors cursor-pointer text-left"
        >
          <div className="flex items-start gap-4">
            <div
              className="flex shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center gap-0 overflow-hidden"
              style={{ backgroundColor: iconBg }}
            >
              <span className="text-medium font-bold leading-tight text-white">
                {dayNum}
              </span>
              <span className="text-small font-bold leading-tight text-white">
                {monthName}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              {event.topic && (
                <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-white bg-[#c56a5a50] mb-1">
                  {lang === "ar" ? event.topic.name_ar : event.topic.name_en}
                </span>
              )}
              <h3 className="font-bold text-gray-800 text-base mt-1">
                {title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                <Clock className="size-4 shrink-0" />
                <span>{formatDateTime(event)}</span>
              </div>
              {place && (
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-0.5">
                  <MapPin className="size-4 shrink-0" />
                  <span>{place}</span>
                </div>
              )}
            </div>
          </div>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="warning"
            className="shrink-0 p-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
            aria-label="Edit"
            onPress={onSelect}
          >
            <Pencil className="size-5" />
          </Button>
        </div>
      );
    };

    const DayEventsPanel = () => (
      <div>
        {eventsList.length === 0 ? (
          <p className="text-sm text-gray-500">
            No events. Use the + button to add one.
          </p>
        ) : (
          <div className="  overflow-hidden bg-white">
            <Accordion variant="bordered">
              {eventsList.map((event) => (
                <AccordionItem
                  key={event.id}
                  title={
                    <EventCardRow
                      key={event.id}
                      event={event}
                      onSelect={() => setSelectedEvent(event)}
                      formatDateTime={formatEventDateTime}
                    />
                  }
                  textValue={event.name_ar}
                ></AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </div>
    );

    const root = createRoot(div);
    dayEventsRootRef.current = root;
    root.render(<DayEventsPanel />);

    return () => {
      if (dayEventsRootRef.current) {
        dayEventsRootRef.current.unmount();
        dayEventsRootRef.current = null;
      }
      const container = document.getElementById("day-events-container");
      if (container) container.remove();
    };
  }, [selectedDate, eventsList, lang]);

  const renderEventContent = (eventInfo: {
    event: {
      id: string;
      title: string;
      event_color?: string;
      extendedProps?: Event;
    };
  }) => {
    const event = eventInfo.event;
    const bgColor = event.event_color || "#3b82f6";
    const eventData = event.extendedProps as Event | undefined;

    return (
      <Tippy
        content={eventData ? <TippyComponent event={eventData} /> : event.title}
        animation="scale"
      >
        <div
          className="text-xs px-1 py-0.5 rounded mb-1 truncate w-full cursor-pointer font-medium text-white"
          style={{
            backgroundColor: bgColor,
          }}
          onClick={() => eventData && setSelectedEvent(eventData)}
        >
          {event.title}
        </div>
      </Tippy>
    );
  };

  // Update ref when state changes
  useEffect(() => {
    openModalRef.current.open = (date: string) => {
      setSelectedDateForAdd(date);
      setIsAddEventModalOpen(true);
    };
  }, []);

  // Add plus button to day cells (shown on hover) - all days get the button and are selectable
  const dayCellDidMount = (arg: { date: Date; el: HTMLElement }) => {
    const dateStr = arg.date.toISOString().split("T")[0];
    if (!dateStr) return;

    const el = arg.el;
    // Ensure cell is position relative so the absolute button is positioned correctly
    el.style.position = "relative";

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.className = "fc-day-plus-button";
    plusButton.setAttribute("aria-label", "Add event");
    plusButton.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>';
    plusButton.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      // Use ref to open modal with the selected date
      openModalRef.current.open(dateStr);
    };

    el.appendChild(plusButton);
  };

  return (
    <div className="p-4">
      {/* Filter Input */}
      <div className="mb-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Filter events by name..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="pl-10 pr-10"
          />
          {filterText && (
            <button
              onClick={() => setFilterText("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {filterText && (
          <p className="mt-2 text-sm text-gray-600">
            Showing {allEvents.length} event{allEvents.length !== 1 ? "s" : ""}{" "}
            matching {filterText}
          </p>
        )}
      </div>

      <section className="w-full h-full p-5 rounded-xl bg-white">
        <FullCalendar
          ref={calendarRef}
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            listPlugin,
            interactionPlugin,
          ]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
          }}
          views={{
            dayGridMonth: {
              buttonText: "Month",
            },
            timeGridWeek: {
              buttonText: "Week",
            },
          }}
          events={displayEvents}
          dateClick={handleDateClick}
          eventContent={renderEventContent}
          dayCellDidMount={dayCellDidMount}
          height="auto"
          editable={false}
          selectable={false}
        />
      </section>

      <EditEventModal
        isOpen={!!selectedEvent}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedEvent(null);
          }
        }}
        event={selectedEvent}
      />

      <AddEventModal
        isOpen={isAddEventModalOpen}
        onOpenChange={(open) => {
          setIsAddEventModalOpen(open);
          if (!open) {
            setSelectedDateForAdd("");
          }
        }}
        selectedDate={selectedDateForAdd}
      />
    </div>
  );
}
