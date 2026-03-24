"use client";

import type { CalendarApi } from "@fullcalendar/core";
import { Button, ButtonGroup, Select, SelectItem } from "@heroui/react";
import { Lang } from "@workspace/i18n";
import {
  PrintButton,
  SearchEvent,
  SyncCalender,
} from "@workspace/ui";
import { getMonthName } from "@workspace/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useCallback, useMemo } from "react";

import type { EventFilters } from "./calendar-types";

type CalendarToolbarProps = {
  calendarApi: () => CalendarApi | null;
  currentDate: Date;
  currentView: "dayGridMonth" | "timeGridWeek";
  lang: Lang;
  todayLabel: string;
  weekLabel: string;
  monthLabel: string;
  onDateChange?: (date: Date) => void;
  onViewChange?: (view: "dayGridMonth" | "timeGridWeek") => void;
  /** Call before changing view so parent can ignore stale datesSet (e.g. January) until we get the correct range. */
  onBeforeViewChange?: (date: Date) => void;
  baseBackendApi: string;
  filters: EventFilters;
  onFiltersChange: (filters: EventFilters) => void;
  ariaYearLabel: string;
  ariaMonthLabel: string;
  readOnly?: boolean;
  /** Labels for read-only toolbar buttons */
  printLabel?: string;
  syncLabel?: string;
  reminderLabel?: string;
  /** Ref to the calendar section to capture as PDF. Passed to PrintButton when readOnly. */
  pdfTargetRef?: React.RefObject<HTMLDivElement | null>;
  /** Filename for the calendar PDF. Default: "calendar.pdf" */
  pdfFilename?: string;
  calendarFeedUrl?: string;
  onSync?: () => void;
  onReminder?: () => void;
};

export function CalendarToolbar({
  calendarApi,
  currentDate,
  currentView,
  lang,
  todayLabel,
  weekLabel,
  monthLabel,
  onDateChange,
  onViewChange,
  onBeforeViewChange,
  baseBackendApi,
  filters,
  onFiltersChange,
  ariaYearLabel,
  ariaMonthLabel,
  readOnly,
  printLabel,
  syncLabel,
  calendarFeedUrl,  
  pdfTargetRef,
  onSync,
}: CalendarToolbarProps) {
  const monthOptions = useMemo(
    () =>
      Array.from({ length: 12 }, (_, monthIndex) => {
        const date = new Date(currentDate.getFullYear(), monthIndex, 1);
        const label = getMonthName(date, lang);
        return { value: monthIndex, label };
      }),
    [currentDate, lang],
  );

  const yearOptions = useMemo(() => {
    const currentYear = currentDate.getFullYear();
    const startYear = currentYear - 5;
    const endYear = currentYear + 5;
    return Array.from({ length: endYear - startYear + 1 }, (_, index) => {
      const year = startYear + index;
      return { value: year, label: year.toString() };
    });
  }, [currentDate]);

  const handleToday = useCallback(() => {
    const api = calendarApi?.();
    if (!api) return;
    api.today();
    onDateChange?.(api.getDate());
  }, [calendarApi, onDateChange]);

  const handlePrev = useCallback(() => {
    const api = calendarApi?.();
    if (!api) return;
    api.prev();
    onDateChange?.(api.getDate());
  }, [calendarApi, onDateChange]);

  const handleNext = useCallback(() => {
    const api = calendarApi?.();
    if (!api) return;
    api.next();
    onDateChange?.(api.getDate());
  }, [calendarApi, onDateChange]);

  const handleChangeView = useCallback(
    (view: "dayGridMonth" | "timeGridWeek") => {
      const api = calendarApi?.();
      if (!api) return;

      // When switching to week view, use today's date instead of currentDate
      // This ensures we show the week containing today, not the month start
      const dateToUse = view === "timeGridWeek" ? new Date() : currentDate;

      onBeforeViewChange?.(dateToUse);
      onDateChange?.(dateToUse);

      // Always use dayGridWeek for week view (no time column)
      const actualView = view === "timeGridWeek" ? "dayGridWeek" : view;
      api.changeView(actualView);
      api.gotoDate(dateToUse);
      onViewChange?.(view);
    },
    [calendarApi, currentDate, onBeforeViewChange, onDateChange, onViewChange],
  );

  const handleMonthChange = useCallback(
    (keys: "all" | Set<React.Key> | undefined) => {
      const api = calendarApi?.();
      if (!api) return;
      const key = keys instanceof Set ? Array.from(keys)[0] : keys;
      const newMonth =
        key !== undefined ? Number(key) : api.getDate().getMonth();
      const calDate = api.getDate();
      const newDate = new Date(calDate.getFullYear(), newMonth, 1);
      api.gotoDate(newDate);
      onDateChange?.(newDate);
    },
    [calendarApi, onDateChange],
  );

  const handleYearChange = useCallback(
    (keys: "all" | Set<React.Key> | undefined) => {
      const api = calendarApi?.();
      if (!api) return;
      const key = keys instanceof Set ? Array.from(keys)[0] : keys;
      const yearStr = key !== undefined ? String(key) : "";
      if (!yearStr) return;
      const newYear = Number(yearStr);
      const calDate = api.getDate();
      const newDate = new Date(newYear, calDate.getMonth(), 1);
      api.gotoDate(newDate);
      onDateChange?.(newDate);
    },
    [calendarApi, onDateChange],
  );

  const monthSelectKey = currentDate.getMonth().toString();
  const yearSelectKey = currentDate.getFullYear().toString();

  return (
    <div>
      <div className="flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:justify-between">
        {readOnly && (
          <ButtonGroup>
            {pdfTargetRef && (
              <PrintButton label={printLabel} pdfTargetRef={pdfTargetRef} />
            )}
            <SyncCalender label={syncLabel} onPress={onSync} calendarFeedUrl={calendarFeedUrl} />
          </ButtonGroup>
        )}
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <ButtonGroup className="me-auto">
          <Button
            onPress={handlePrev}
            color="primary"
            isIconOnly
            className={`${lang === "ar" ? "rounded-r-lg!" : "rounded-l-lg!"}`}
            startContent={
              <ChevronRight
                className={`${lang === "en" ? "rotate-180" : ""} size-4`}
              />
            }
          />

          <Button
            type="button"
            onPress={handleToday}
            color="primary"
            className="border-x border-gray-200"
          >
            {todayLabel}
          </Button>

          <Button
            onPress={handleNext}
            isIconOnly
            color="primary"
            className={`${lang === "ar" ? "rounded-l-lg!" : "rounded-r-lg!"}`}
            startContent={
              <ChevronLeft
                className={`${lang === "en" ? "rotate-180" : ""} size-4`}
              />
            }
          />
        </ButtonGroup>

        <Select
          radius="sm"
          variant="bordered"
          className="max-w-[120px]"
          color="primary"
          selectedKeys={[yearSelectKey]}
          onSelectionChange={handleYearChange}
          aria-label={ariaYearLabel}
        >
          {yearOptions.map((year) => (
            <SelectItem key={String(year.value)}>{year.label}</SelectItem>
          ))}
        </Select>

        <Select
          radius="sm"
          variant="bordered"
          color="primary"
          className="max-w-[120px] me-auto"
          selectedKeys={[monthSelectKey]}
          onSelectionChange={handleMonthChange}
          aria-label={ariaMonthLabel}
        >
          {monthOptions.map((month) => (
            <SelectItem key={String(month.value)}>{month.label}</SelectItem>
          ))}
        </Select>

        <SearchEvent
          lang={lang}
          filters={filters}
          onFiltersChange={onFiltersChange}
          baseBackendApi={baseBackendApi}
        />

        <ButtonGroup>
          <Button
            radius="sm"
            onPress={() => handleChangeView("timeGridWeek")}
            className={`px-3 py-2 rounded-none text-sm ${
              currentView === "timeGridWeek"
                ? "bg-primary text-white"
                : "bg-slate-100 dark:bg-dark-gray-2 border border-primary text-primary dark:text-white hover:bg-slate-200"
            }`}
          >
            {weekLabel}
          </Button>

          <Button
            radius="sm"
            onPress={() => handleChangeView("dayGridMonth")}
            className={`px-3 py-2 rounded-none text-sm ${
              currentView === "dayGridMonth"
                ? "bg-primary text-white"
                : "bg-slate-100 dark:bg-dark-gray-2 border border-primary text-primary dark:text-white hover:bg-slate-200"
            }`}
          >
            {monthLabel}
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}
