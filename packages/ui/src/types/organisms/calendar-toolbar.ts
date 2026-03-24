import type { CalendarApi } from "@fullcalendar/core";
import type { Lang } from "@workspace/i18n";
import type React from "react";

import type { EventFilters } from "./calendar-types";

export type CalendarToolbarProps = {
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
