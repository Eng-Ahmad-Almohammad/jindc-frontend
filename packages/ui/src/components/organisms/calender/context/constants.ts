"use client";

import { CalendarContextValue } from "@workspace/ui";
import { createContext } from "react";

export const CalendarContext = createContext<CalendarContextValue | undefined>(
  undefined,
);
