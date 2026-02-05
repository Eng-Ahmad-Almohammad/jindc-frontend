"use client";

import type { CalendarApi } from "@fullcalendar/core";
import { Button } from "@heroui/react";
import { Lang } from "@workspace/i18n";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useMemo } from "react";



import { EventFilters, SearchEvent } from "./search-event";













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
  // Search props
  baseBackendApi: string;
  onFiltersChange: (filters: EventFilters) => void;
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
  baseBackendApi,
  onFiltersChange,
}: CalendarToolbarProps) {
  const localeCode = lang === "ar" ? "ar-EG" : "en-GB";

  const monthOptions = useMemo(
    () =>
      Array.from({ length: 12 }, (_, monthIndex) => {
        const label = new Date(
          currentDate.getFullYear(),
          monthIndex,
          1,
        ).toLocaleString(localeCode, { month: "long" });
        return { value: monthIndex, label };
      }),
    [currentDate, localeCode],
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

  const handleToday = () => {
    const api = calendarApi?.();
    if (!api) return;
    api.today();
    const newDate = api.getDate();
    onDateChange?.(newDate);
  };

  const handlePrev = () => {
    const api = calendarApi?.();
    if (!api) return;
    api.prev();
    const newDate = api.getDate();
    onDateChange?.(newDate);
  };

  const handleNext = () => {
    const api = calendarApi?.();
    if (!api) return;
    api.next();
    const newDate = api.getDate();
    onDateChange?.(newDate);
  };

  const handleChangeView = (view: "dayGridMonth" | "timeGridWeek") => {
    const api = calendarApi?.();
    if (!api) return;
    api.changeView(view);
    onViewChange?.(view);
  };

  const handleMonthChange: React.ChangeEventHandler<HTMLSelectElement> = (
    event,
  ) => {
    const api = calendarApi?.();
    if (!api) return;
    const newMonth = Number(event.target.value);
    const newDate = new Date(currentDate.getFullYear(), newMonth, 1);
    api.gotoDate(newDate);
    onDateChange?.(newDate);
  };

  const handleYearChange: React.ChangeEventHandler<HTMLSelectElement> = (
    event,
  ) => {
    const api = calendarApi?.();
    if (!api) return;
    const newYear = Number(event.target.value);
    const newDate = new Date(newYear, currentDate.getMonth(), 1);
    api.gotoDate(newDate);
    onDateChange?.(newDate);
  };
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Left: navigation */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center rounded-lg overflow-hidden border border-primary/20">
          <Button
            onPress={handlePrev}
            className="px-2 py-2 rounded-none bg-primary text-white hover:bg-slate-800"
            isIconOnly
            startContent={
              <ChevronRight
                className={`${lang === "en" ? "rotate-180" : ""} size-4`}
              />
            }
          />{" "}
          <Button
            type="button"
            onPress={handleToday}
            className="px-3 py-2 rounded-none border-x-1 border-gray-300 bg-primary text-white text-sm"
          >
            {todayLabel}
          </Button>
          <Button
            onPress={handleNext}
            className="px-2 py-2 rounded-none bg-primary text-white hover:bg-slate-800"
            isIconOnly
            startContent={
              <ChevronLeft
                className={`${lang === "en" ? "rotate-180" : ""} size-4`}
              />
            }
          />
        </div>
      </div>

      {/* Right: view switch */}
      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-lg overflow-hidden border ">
          <Button
            className={`group rounded-none bg-primary group-hover:bg-slate-200 ${lang === "ar" ? "border-l-1 border-gray-300" : "border-r-1 border-gray-300"}  `}
          >
            <select
              value={currentDate.getFullYear()}
              onChange={handleYearChange}
              className="w-full text-center bg-primary h-full text-sm text-white focus:outline-none appearance-none cursor-pointer"
              style={{
                backgroundImage: "none",
              }}
            >
              {yearOptions.map((year) => (
                <option key={year.value} value={year.value}>
                  {year.label}
                </option>
              ))}
            </select>
          </Button>
          <Button className="group rounded-none  bg-primary  group-hover:bg-slate-200">
            <select
              value={currentDate.getMonth()}
              onChange={handleMonthChange}
              className="w-full text-center  h-full text-sm bg-primary text-white focus:outline-none appearance-none cursor-pointer"
              style={{
                backgroundImage: "none",
              }}
            >
              {monthOptions.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </Button>
        </div>
        <SearchEvent
          lang={lang}
          baseBackendApi={baseBackendApi}
          onFiltersChange={onFiltersChange}
        />{" "}
        <div className="flex items-center rounded-lg overflow-hidden border border-primary/20">
          <Button
            onPress={() => handleChangeView("timeGridWeek")}
            className={`px-3 py-2 rounded-none text-sm ${
              currentView === "timeGridWeek"
                ? "bg-primary text-white"
                : "bg-slate-100 text-primary hover:bg-slate-200"
            }`}
          >
            {weekLabel}
          </Button>
          <Button
            onPress={() => handleChangeView("dayGridMonth")}
            className={`px-3 py-2 rounded-none text-sm ${
              currentView === "dayGridMonth"
                ? "bg-primary text-white"
                : "bg-slate-100 text-primary hover:bg-slate-200"
            }`}
          >
            {monthLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
