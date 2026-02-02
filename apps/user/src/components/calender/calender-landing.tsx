"use client";

import { useGetEventsAdmin } from "@/hooks/queries";
import { Event } from "@workspace/types";
import { CalendarComponent } from "@workspace/ui";
import React from "react";

export function CalendarLanding() {
  const { data: eventsResponse } = useGetEventsAdmin();
  const allEvents: Event[] = eventsResponse?.data ?? [];

  return <CalendarComponent events={allEvents} />;
}
