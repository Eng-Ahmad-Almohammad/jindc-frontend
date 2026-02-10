"use client";

import { CalendarContext } from "@workspace/ui";
import { useContext } from "react";

export function useCalendarContext() {
  const context = useContext(CalendarContext);

  if (!context) {
    throw new Error(
      "useCalendarContext must be used within a CalendarProvider",
    );
  }

  return context;
}
