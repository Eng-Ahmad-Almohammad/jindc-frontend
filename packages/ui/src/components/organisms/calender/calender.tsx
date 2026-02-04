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
import { useEventHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CreateEventPayload, Event } from "@workspace/types";
import { AddEventModal, EditEventModal, RenderEvent } from "@workspace/ui";
import React from "react";
import { useEffect, useRef } from "react";
import { Root, createRoot } from "react-dom/client";

import { DayEventsPanel } from "./day-events-panel";
import { EventCardRow } from "./event-card-row";
import { PlusButtonEvent } from "./plus-button-event";
import { SearchEvent } from "./search-event";

export function CalendarComponent({
  events,
  baseBackendApi,
  createEventMutation,
  updateEventMutation,
  deleteEventMutation,
  queryClient,
}: {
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
}) {
  const { lang, locale } = useI18n();
  const calendarRef = useRef<FullCalendar>(null);
  const dayEventsRootRef = useRef<Root | null>(null);
  const { calender } = locale.common;

  const {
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
    handleDeleteEvent,
    handleDateClick,
    handleFilteredEventsChange,
    normalizeDate,
    formatEventDateTime,
  } = useEventHelper({
    initialEvents: events,
    createEventMutation,
    deleteEventMutation,
    queryClient,
  });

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
              deleteEventMutation ??
              (async () => ({ success: true, message: "تم الحذف بنجاح" }))
            }
            formatDateTime={props.formatDateTime}
            lang={lang}
          />
        )}
        setSelectedEvent={setSelectedEvent}
        formatEventDateTime={formatEventDateTime}
        lang={lang}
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
    PlusButtonEvent({
      date: arg.date,
      el: arg.el,
      openModalRef: openModalRef.current,
    });
  };

  return (
    <div className="p-4">
      {/* Filter Input */}

      <section className="w-full h-full p-5 rounded-xl bg-white">
        <SearchEvent
          events={allEvents}
          lang={lang}
          normalizeDate={normalizeDate}
          onFilteredEventsChange={handleFilteredEventsChange}
        />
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
          headerToolbar={{
            left: `prev,next today`,
            center: "title",
            right: "dayGridMonth,timeGridWeek",
          }}
          buttonText={{
            today: calender.actions.today,
          }}
          views={{
            dayGridMonth: {
              buttonText: calender.views.month,
            },
            timeGridWeek: {
              buttonText: calender.views.week,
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
    </div>
  );
}
