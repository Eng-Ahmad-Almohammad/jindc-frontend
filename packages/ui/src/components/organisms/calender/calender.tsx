"use client";

import type { EventContentArg } from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import { useGetEvents } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import type { RecurrenceValue } from "@workspace/types";
import {
  CalendarGrid,
  CalendarToolbar,
  CreateEventComponent,
  DayEventsPanel,
  DeleteEventComponent,
  EditEventModal,
  EventCardRow,
  PlusButtonEvent,
  RenderEvent,
  useCalendarContext,
  useCalendarDateRange,
  useCalendarFiltersFromUrl,
  useCalendarMutations,
  useDayEventsPanelEffect,
  useEventHelper,
} from "@workspace/ui";
import React, { Fragment, useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export function CalendarComponent({
  readOnly = false,
  calendarFeedUrl,
  isLoggedIn = false,
}: {
  readOnly?: boolean;
  calendarFeedUrl?: string;
  isLoggedIn?: boolean;
}) {
  const { lang, locale } = useI18n();
  const { filters, setFilters } = useCalendarFiltersFromUrl();
  const calendarRef = useRef<FullCalendar>(null);
  const hasInitialGoto = useRef(false);
  /** After initial gotoDate, only accept datesSet that matches this month/year so we ignore stale January. */
  const expectedInitialRef = useRef<{ month: number; year: number } | null>(
    null,
  );
  const { baseBackendApi } = useCalendarContext();

  const {
    currentDate,
    setCurrentDate,
    currentView,
    setCurrentView,
    dateRange,
    onDatesSet,
  } = useCalendarDateRange();

  const { queryClient } = useCalendarMutations();

  const fromDate = dateRange.start.toISOString();
  const toDate = dateRange.end.toISOString();

  const { data: eventsResponse, isPending } = useGetEvents({
    params: {
      from_date: fromDate,
      to_date: toDate,
      topic: filters.topic,
      search: filters.search,
      section: filters.section,
      recurrence: filters.recurrence as RecurrenceValue | undefined,
    },
    BASE_BACKEND_API: baseBackendApi,
  });

  const events = eventsResponse?.data ?? [];

  const {
    selectedEvent,
    setSelectedEvent,
    eventsList,
    selectedDate,
    displayEvents,
    openModalRef,
    handleUpdateEvent,
    handleDateClick,
    formatEventDateTime,
  } = useEventHelper({
    initialEvents: events,
    queryClient,
  });

  const { setSelectedDate, setEventsList, createEvent } = useCalendarContext();
  const dayEventsContainer = useDayEventsPanelEffect(selectedDate);

  const calendarApi = useCallback(
    () => calendarRef.current?.getApi() ?? null,
    [],
  );

  const calendarSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasInitialGoto.current) return undefined;
    const api = calendarRef.current?.getApi();
    if (!api) return undefined;
    hasInitialGoto.current = true;
    expectedInitialRef.current = {
      month: currentDate.getMonth(),
      year: currentDate.getFullYear(),
    };
    api.gotoDate(currentDate);
    return undefined;
  }, [currentDate]);

  const renderEventContent = useCallback(
    (eventInfo: EventContentArg) => (
      <RenderEvent
        eventInfo={eventInfo}
        onSelect={readOnly ? undefined : setSelectedEvent}
        readOnly={readOnly}
      />
    ),
    [setSelectedEvent, readOnly],
  );

  const { calender } = locale.common;

  const dayCellDidMount = useCallback(
    (arg: { date: Date; el: HTMLElement }) => {
      if (!readOnly) {
        PlusButtonEvent({
          date: arg.date,
          el: arg.el,
          openModalRef: openModalRef.current,
          ariaLabel: calender.aria.addEvent,
        });
      }
    },
    [readOnly, openModalRef, calender.aria.addEvent],
  );

  const onBeforeViewChange = useCallback(
    (date: Date) => {
      expectedInitialRef.current = {
        month: date.getMonth(),
        year: date.getFullYear(),
      };
      // Clear selected date and events list when view changes
      setSelectedDate("");
      setEventsList([]);
    },
    [setSelectedDate, setEventsList],
  );

  const handleDatesSet = useCallback(
    (arg: { start: Date; end: Date; view: { type: string } }) => {
      if (!hasInitialGoto.current) {
        if (
          arg.view.type === "dayGridMonth" ||
          arg.view.type === "timeGridWeek" ||
          arg.view.type === "dayGridWeek"
        ) {
          // Normalize dayGridWeek to timeGridWeek for state management
          const viewType =
            arg.view.type === "dayGridWeek" ? "timeGridWeek" : arg.view.type;
          setCurrentView(viewType as "dayGridMonth" | "timeGridWeek");
        }
        return;
      }
      const expected = expectedInitialRef.current;
      if (expected) {
        const sameMonth =
          arg.start.getMonth() === expected.month &&
          arg.start.getFullYear() === expected.year;
        if (!sameMonth) return;
        expectedInitialRef.current = null;
      }
      setCurrentDate(arg.start);
      if (
        arg.view.type === "dayGridMonth" ||
        arg.view.type === "timeGridWeek" ||
        arg.view.type === "dayGridWeek"
      ) {
        // Normalize dayGridWeek to timeGridWeek for state management
        const viewType =
          arg.view.type === "dayGridWeek" ? "timeGridWeek" : arg.view.type;
        setCurrentView(viewType as "dayGridMonth" | "timeGridWeek");
      }
      onDatesSet(arg);
    },
    [onDatesSet, setCurrentDate, setCurrentView],
  );

  return (
    <Fragment>
      <div className="p-4">
        <section className="w-full h-full min-h-[60vh] p-5 rounded-xl bg-white dark:bg-transparent   flex flex-col gap-4">
          <CalendarToolbar
            calendarApi={calendarApi}
            currentDate={currentDate}
            currentView={currentView}
            lang={lang}
            todayLabel={calender.actions.today}
            weekLabel={calender.views.week}
            monthLabel={calender.views.month}
            onDateChange={(date: Date) => {
              setCurrentDate(date);
              // Clear selected date and events list when navigating
              setSelectedDate("");
              setEventsList([]);
            }}
            onViewChange={setCurrentView}
            onBeforeViewChange={onBeforeViewChange}
            baseBackendApi={baseBackendApi}
            filters={filters}
            onFiltersChange={setFilters}
            ariaYearLabel={calender.aria.year}
            ariaMonthLabel={calender.aria.month}
            readOnly={readOnly}
            pdfTargetRef={readOnly ? calendarSectionRef : undefined}
            pdfFilename="calendar.pdf"
            calendarFeedUrl={calendarFeedUrl}
          />
          <div ref={calendarSectionRef} className="flex flex-col gap-4">
            <CalendarGrid
              calendarRef={calendarRef}
              initialDate={currentDate}
              isPending={isPending}
              displayEvents={displayEvents}
              handleDateClick={handleDateClick}
              renderEventContent={renderEventContent}
              dayCellDidMount={dayCellDidMount}
              onDatesSet={handleDatesSet}
              todayLabel={calender.actions.today}
              monthLabel={calender.views.month}
              weekLabel={calender.views.week}
              lang={lang}
              readOnly={readOnly}
            />
          </div>
        </section>

        <EditEventModal
          isOpen={!!selectedEvent}
          baseBackendApi={baseBackendApi}
          onOpenChange={(open) => {
            if (!open) setSelectedEvent(null);
          }}
          onUpdateEvent={handleUpdateEvent}
          event={selectedEvent}
        />
      </div>

      {dayEventsContainer &&
        createPortal(
          <DayEventsPanel
            eventsList={eventsList}
            EventCardRow={({ event, formatDateTime, onSelect }) => (
              <EventCardRow
                event={event}
                onSelect={onSelect}
                formatDateTime={formatDateTime}
                lang={lang}
                locale={locale}
                readOnly={readOnly}
              />
            )}
            setSelectedEvent={(event) => setSelectedEvent(event)}
            formatEventDateTime={formatEventDateTime}
            lang={lang}
            locale={locale}
            readOnly={readOnly}
            isLoggedIn={isLoggedIn}
            isLoading={!!createEvent?.isPending}
          />,
          dayEventsContainer,
        )}

      <DeleteEventComponent />
      <CreateEventComponent />
    </Fragment>
  );
}
