"use client";

import {
  DateCountersProps,
  DayCounter,
  MonthCounter,
  YearCounter,
  cn,
} from "@workspace/ui";
import React from "react";

export function DateController({
  currentDate,
  setCurrentDate,
  lang,
  className,
  onDateChange,
}: DateCountersProps) {
  const direction = lang === "ar" ? "rtl" : "ltr";
  const currentYear = new Date().getFullYear();
  const yearStart = new Date(currentYear, 0, 1); // January 1st of current year
  const yearEnd = new Date(currentYear, 11, 31); // December 31st of current year

  const updateDate = (newDate: Date) => {
    setCurrentDate(newDate);
    onDateChange?.(newDate);
  };

  // Normalize dates to compare only date parts (ignore time)
  const normalizeDate = (date: Date) => {
    const normalized = new Date(date);
    normalized.setHours(0, 0, 0, 0);
    return normalized;
  };

  const normalizedYearStart = normalizeDate(yearStart);
  const normalizedYearEnd = normalizeDate(yearEnd);

  const incrementDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    // Only update if still within current year
    if (normalizeDate(newDate) <= normalizedYearEnd) {
      updateDate(newDate);
    }
  };

  const decrementDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    // Only update if still within current year
    if (normalizeDate(newDate) >= normalizedYearStart) {
      updateDate(newDate);
    }
  };

  const incrementMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    // Only update if still within current year
    if (normalizeDate(newDate) <= normalizedYearEnd) {
      updateDate(newDate);
    }
  };

  const decrementMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    // Only update if still within current year
    if (normalizeDate(newDate) >= normalizedYearStart) {
      updateDate(newDate);
    }
  };

  const incrementYear = () => {
    // Year increment disabled - do nothing
  };

  const decrementYear = () => {
    // Year decrement disabled - do nothing
  };

  // Check if we're at boundaries

  // Check if day increment/decrement would go outside year boundaries
  const dayIncrementTest = new Date(currentDate);
  dayIncrementTest.setDate(dayIncrementTest.getDate() + 1);
  const dayIncrementDisabled =
    normalizeDate(dayIncrementTest) > normalizedYearEnd;

  const dayDecrementTest = new Date(currentDate);
  dayDecrementTest.setDate(dayDecrementTest.getDate() - 1);
  const dayDecrementDisabled =
    normalizeDate(dayDecrementTest) < normalizedYearStart;

  // Check if month increment/decrement would go outside year boundaries
  const monthIncrementTest = new Date(currentDate);
  monthIncrementTest.setMonth(monthIncrementTest.getMonth() + 1);
  const monthIncrementDisabled =
    normalizeDate(monthIncrementTest) > normalizedYearEnd;

  const monthDecrementTest = new Date(currentDate);
  monthDecrementTest.setMonth(monthDecrementTest.getMonth() - 1);
  const monthDecrementDisabled =
    normalizeDate(monthDecrementTest) < normalizedYearStart;

  return (
    <div
      className={cn(
        "flex w-full items-center  justify-center gap-8",
        className,
      )}
      dir={direction}
    >
      <DayCounter
        currentDate={currentDate}
        lang={lang}
        onIncrement={incrementDay}
        onDecrement={decrementDay}
        incrementDisabled={dayIncrementDisabled}
        decrementDisabled={dayDecrementDisabled}
      />
      <MonthCounter
        currentDate={currentDate}
        lang={lang}
        onIncrement={incrementMonth}
        onDecrement={decrementMonth}
        incrementDisabled={monthIncrementDisabled}
        decrementDisabled={monthDecrementDisabled}
      />
      <YearCounter
        currentDate={currentDate}
        lang={lang}
        onIncrement={incrementYear}
        onDecrement={decrementYear}
      />
    </div>
  );
}
