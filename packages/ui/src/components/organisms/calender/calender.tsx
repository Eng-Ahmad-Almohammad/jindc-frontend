"use client";

/* eslint-disable react/prop-types -- Props typed with TypeScript (Event, eventInfo) */
import type { EventContentArg } from "@fullcalendar/core";
import arLocale from "@fullcalendar/core/locales/ar";
import enLocale from "@fullcalendar/core/locales/en-gb";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { Spinner } from "@heroui/react";
import { useEventHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import type { CreateEventPayload, Event } from "@workspace/types";
import { AddEventModal, EditEventModal, RenderEvent } from "@workspace/ui";
import React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Root, createRoot } from "react-dom/client";

import { CalendarToolbar } from "./calendar-toolbar";
import { DayEventsPanel } from "./day-events-panel";
import { EventCardRow } from "./event-card-row";
import { PlusButtonEvent } from "./plus-button-event";
import { EventFilters } from "./search-event";

export function CalendarComponent({
  isPending,
  events,
  baseBackendApi,
  createEventMutation,
  updateEventMutation,
  deleteEventMutation,
  queryClient,
  onDatesSet,
  onFiltersChange,
  readOnly = false,
}: {
  isPending: boolean;
  events: Event[];
  baseBackendApi: string;
  createEventMutation?: (payload: CreateEventPayload) => Promise<{
    success: boolean;
    message?: string;
  }>;
  updateEventMutation?: (
    id: string,
    payload: Partial<CreateEventPayload>,
  ) => Promise<{
    success: boolean;
    message?: string;
  }>;
  deleteEventMutation?: (id: string) => Promise<{
    success: boolean;
    message?: string;
  }>;
  queryClient?: {
    invalidateQueries: (options: {
      queryKey: string[];
    }) => void | Promise<unknown>;
    refetchQueries?: (options: {
      queryKey: string[];
    }) => void | Promise<unknown>;
  };
  onDatesSet?: (arg: {
    start: Date;
    end: Date;
    startStr: string;
    endStr: string;
  }) => void;
  onFiltersChange?: (filters: EventFilters) => void;
  readOnly?: boolean;
}) {
  const { lang, locale } = useI18n();
  const calendarRef = useRef<FullCalendar>(null);
  const dayEventsRootRef = useRef<Root | null>(null);
  const { calender } = locale.common;

  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [currentView, setCurrentView] = useState<
    "dayGridMonth" | "timeGridWeek"
  >("dayGridMonth");

  const calendarApi = useCallback(
    () => calendarRef.current?.getApi() ?? null,
    [],
  );

  const {
    selectedEvent,
    setSelectedEvent,
    eventsList,
    selectedDate,
    displayEvents,
    isAddEventModalOpen,
    setIsAddEventModalOpen,
    selectedDateForAdd,
    setSelectedDateForAdd,
    openModalRef,
    handleCreateEvent,
    handleDeleteEvent,
    handleDateClick,
    handleFiltersChange,
    formatEventDateTime,
  } = useEventHelper({
    initialEvents: events,
    createEventMutation,
    deleteEventMutation,
    queryClient,
  });

  const handleToolbarFiltersChange = useCallback(
    (filters: EventFilters) => {
      handleFiltersChange(filters);
      onFiltersChange?.(filters);
    },
    [handleFiltersChange, onFiltersChange],
  );

  // Expand events under the clicked day row (inject row + render React panel)
  useEffect(() => {
    const oldContainer = document.getElementById("day-events-container");
    if (oldContainer) {
      const rootToUnmount = dayEventsRootRef.current;
      dayEventsRootRef.current = null;
      if (rootToUnmount) {
        queueMicrotask(() => {
          rootToUnmount.unmount();
          oldContainer.remove();
        });
      } else {
        oldContainer.remove();
      }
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

    const root = createRoot(div);
    dayEventsRootRef.current = root;
    root.render(
      <DayEventsPanel
        eventsList={eventsList}
        EventCardRow={(props) => (
          <EventCardRow
            event={props.event}
            onSelect={props.onSelect}
            onDelete={
              readOnly
                ? undefined
                : (deleteEventMutation ??
                  (async () => ({ success: true, message: "تم الحذف بنجاح" })))
            }
            formatDateTime={props.formatDateTime}
            lang={lang}
            readOnly={readOnly}
          />
        )}
        setSelectedEvent={setSelectedEvent}
        formatEventDateTime={formatEventDateTime}
        lang={lang}
        locale={locale}
      />,
    );

    return () => {
      const rootToUnmount = dayEventsRootRef.current;
      dayEventsRootRef.current = null;
      const container = document.getElementById("day-events-container");
      if (rootToUnmount || container) {
        queueMicrotask(() => {
          if (rootToUnmount) rootToUnmount.unmount();
          if (container) container.remove();
        });
      }
    };
  }, [
    selectedDate,
    eventsList,
    lang,
    locale,
    readOnly,
    deleteEventMutation,
    handleDeleteEvent,
    formatEventDateTime,
    setSelectedEvent,
  ]);

  const renderEventContent = (eventInfo: EventContentArg) => (
    <RenderEvent eventInfo={eventInfo} onSelect={setSelectedEvent} />
  );

  // Add plus button to day cells (shown on hover) - all days get the button and are selectable
  // Add plus button to day cells (shown on hover) - all days get the button and are selectable
  const dayCellDidMount = (arg: { date: Date; el: HTMLElement }) => {
    if (!readOnly) {
      PlusButtonEvent({
        date: arg.date,
        el: arg.el,
        openModalRef: openModalRef.current,
      });
    }
  };

  return (
    <div className="p-4">
      <section className="w-full h-full min-h-[60vh] p-5 rounded-xl bg-white flex flex-col gap-4">
        <div className="flex flex-col gap-4">
          <CalendarToolbar
            calendarApi={calendarApi}
            currentDate={currentDate}
            currentView={currentView}
            lang={lang}
            todayLabel={calender.actions.today}
            weekLabel={calender.views.week}
            monthLabel={calender.views.month}
            onDateChange={setCurrentDate}
            onViewChange={setCurrentView}
            baseBackendApi={baseBackendApi}
            onFiltersChange={handleToolbarFiltersChange}
          />

          {isPending && (
            <Spinner color="primary" size="lg" className="mx-auto my-20" />
          )}

          {!isPending && (
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <FullCalendar
                ref={calendarRef}
                plugins={[
                  dayGridPlugin,
                  timeGridPlugin,
                  listPlugin,
                  interactionPlugin,
                ]}
                initialView="dayGridMonth"
                locale={lang === "ar" ? arLocale : enLocale}
                headerToolbar={false}
                buttonText={{
                  today: calender.actions.today,
                }}
                views={{
                  dayGridMonth: {
                    buttonText: calender.views.month,
                    dayMaxEvents: 3,
                  },
                  timeGridWeek: {
                    buttonText: calender.views.week,
                  },
                }}
                events={displayEvents}
                dateClick={handleDateClick}
                eventContent={renderEventContent}
                dayCellDidMount={dayCellDidMount}
                datesSet={(arg) => {
                  setCurrentDate(arg.start);
                  if (
                    arg.view.type === "dayGridMonth" ||
                    arg.view.type === "timeGridWeek"
                  ) {
                    setCurrentView(arg.view.type);
                  }
                  if (onDatesSet) {
                    onDatesSet(arg);
                  }
                }}
                height="auto"
                editable={false}
                selectable={false}
              />
            </div>
          )}
        </div>
      </section>

      {!readOnly && (
        <>
          <EditEventModal
            isOpen={!!selectedEvent}
            baseBackendApi={baseBackendApi}
            onOpenChange={(open) => {
              if (!open) {
                setSelectedEvent(null);
              }
            }}
            onUpdateEvent={updateEventMutation}
            event={selectedEvent}
            queryClient={queryClient}
          />

          <AddEventModal
            isOpen={isAddEventModalOpen}
            baseBackendApi={baseBackendApi}
            onCreateEvent={handleCreateEvent}
            onOpenChange={(open) => {
              setIsAddEventModalOpen(open);
              if (!open) {
                setSelectedDateForAdd("");
              }
            }}
            selectedDate={selectedDateForAdd}
          />
        </>
      )}
    </div>
  );
}
