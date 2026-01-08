"use client";

import { Lang, getLocales } from "@workspace/i18n";
import { DateCountersProps, DateSegmentCounter } from "@workspace/ui";
import React from "react";

export const weekdayLabels: Record<Lang, Intl.Locale> = {
  en: new Intl.Locale("en-US"),
  ar: new Intl.Locale("ar-EG"),
};

export const monthLabels: Record<Lang, Intl.Locale> = {
  en: new Intl.Locale("en-US"),
  ar: new Intl.Locale("ar-EG"),
};

export const getWeekdayName = (date: Date, lang: Lang) => {
  const locale = weekdayLabels[lang] ?? weekdayLabels.en;

  return date.toLocaleDateString(
    locale?.baseName ?? (lang === "ar" ? "ar-EG" : "en-US"),
    {
      weekday: "long",
    },
  );
};

export const getMonthName = (date: Date, lang: Lang) => {
  const locale = monthLabels[lang] ?? monthLabels.en;

  return date.toLocaleDateString(
    locale?.baseName ?? (lang === "ar" ? "ar-EG" : "en-US"),
    {
      month: "long",
    },
  );
};

export function DayCounter({
  currentDate,
  lang,
  className,
  onIncrement,
  onDecrement,
  incrementDisabled,
  decrementDisabled,
}: Omit<DateCountersProps, "setCurrentDate"> & {
  onIncrement?: () => void;
  onDecrement?: () => void;
  incrementDisabled?: boolean;
  decrementDisabled?: boolean;
}) {
  const locale = getLocales(lang);
  const weekdayName = getWeekdayName(currentDate, lang);
  const dayNumber = currentDate.getDate();
  const dayNumberDisplay = dayNumber.toString();
  const dayValue = `${weekdayName} ${dayNumberDisplay}`;

  return (
    <DateSegmentCounter
      value={dayValue}
      label={locale?.common?.global?.dates?.day}
      lang={lang}
      className={className}
      onIncrement={onIncrement}
      onDecrement={onDecrement}
      incrementDisabled={incrementDisabled}
      decrementDisabled={decrementDisabled}
    />
  );
}

export function MonthCounter({
  currentDate,
  lang,
  className,
  onIncrement,
  onDecrement,
  incrementDisabled,
  decrementDisabled,
}: Omit<DateCountersProps, "setCurrentDate"> & {
  onIncrement?: () => void;
  onDecrement?: () => void;
  incrementDisabled?: boolean;
  decrementDisabled?: boolean;
}) {
  const locale = getLocales(lang);
  const monthName = getMonthName(currentDate, lang);

  return (
    <DateSegmentCounter
      value={monthName}
      label={locale?.common?.global?.dates?.month}
      lang={lang}
      className={className}
      onIncrement={onIncrement}
      onDecrement={onDecrement}
      incrementDisabled={incrementDisabled}
      decrementDisabled={decrementDisabled}
    />
  );
}

export function YearCounter({
  currentDate,
  lang,
  className,
  onIncrement,
  onDecrement,
}: Omit<DateCountersProps, "setCurrentDate"> & {
  onIncrement?: () => void;
  onDecrement?: () => void;
}) {
  const locale = getLocales(lang);

  return (
    <DateSegmentCounter
      value={currentDate.getFullYear()}
      label={locale?.common?.global?.dates?.year}
      lang={lang}
      className={className}
      onIncrement={onIncrement}
      onDecrement={onDecrement}
      disabled={true}
    />
  );
}
