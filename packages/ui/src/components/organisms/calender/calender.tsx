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
import { useQueryClient } from "@tanstack/react-query";
import { useEventHelper, useGetEvents } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import type { CreateEventPayload } from "@workspace/types";
import {
  AddEventModal,
  EditEventModal,
  RenderEvent,
  useCreateEvent,
  useDeleteEvent,
  useUpdateEvent,
} from "@workspace/ui";
import React, { useMemo } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Root, createRoot } from "react-dom/client";

import { CalendarToolbar } from "./calendar-toolbar";
import { DayEventsPanel } from "./day-events-panel";
import { EventCardRow } from "./event-card-row";
import { PlusButtonEvent } from "./plus-button-event";
import { EventFilters } from "./search-event";

export function CalendarComponent({
  baseBackendApi,
  readOnly = false,
}: {
  baseBackendApi: string;
  readOnly?: boolean;
}) {
  const { lang, locale } = useI18n();
  const [filters, setFilters] = useState<EventFilters>({});
  const calendarRef = useRef<FullCalendar>(null);
  const dayEventsRootRef = useRef<Root | null>(null);
  const queryClientInstance = useQueryClient();

  const queryClient = useMemo(
    () => ({
      invalidateQueries: (options: { queryKey: string[] }) =>
        queryClientInstance.invalidateQueries({ queryKey: options.queryKey }),
      refetchQueries: (options: { queryKey: string[] }) =>
        queryClientInstance.refetchQueries({ queryKey: options.queryKey }),
    }),
    [queryClientInstance],
  );

  const { mutateAsync: createEventMutation } = useCreateEvent({
    BASE_BACKEND_API: baseBackendApi,
  });
  const { mutateAsync: updateEventMutation } = useUpdateEvent({
    BASE_BACKEND_API: baseBackendApi,
  });
  const { mutateAsync: deleteEventAction } = useDeleteEvent({
    BASE_BACKEND_API: baseBackendApi,
  });

  const { calender } = locale.common;

  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [currentView, setCurrentView] = useState<
    "dayGridMonth" | "timeGridWeek"
  >("dayGridMonth");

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

  // Format dates as ISO strings for the API
  const fromDate = dateRange.start.toISOString();
  const toDate = dateRange.end.toISOString();

  const { data: eventsResponse, isPending } = useGetEvents({
    params: {
      from_date: fromDate,
      to_date: toDate,
      topic: filters.topic,
      search: filters.search,
    },
    BASE_BACKEND_API: baseBackendApi,
  });

  const events = eventsResponse?.data ?? [];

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

  const deleteEventMutation = useCallback(
    async (id: string) => {
      const response = await deleteEventAction({ id });
      return {
        success: response?.success ?? false,
        message: response?.message,
      };
    },
    [deleteEventAction],
  );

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

  const onFiltersChange = useCallback((nextFilters: EventFilters) => {
    setFilters(nextFilters);
  }, []);

  // Handle date range changes from calendar navigation
  const onDatesSet = useCallback(
    (arg: { start: Date; end: Date; startStr: string; endStr: string }) => {
      // For month view, fetch the entire month (not just visible days)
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
            onUpdateEvent={handleUpdateEvent}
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
