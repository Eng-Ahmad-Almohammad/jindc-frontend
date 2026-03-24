"use client";
import { Accordion, AccordionItem, Skeleton } from "@heroui/react";
import { Locale } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import React from "react";



import { EventDetails } from "./event-details";












export function DayEventsPanel({
  eventsList,
  EventCardRow,
  setSelectedEvent,
  formatEventDateTime,
  lang,
  locale,
  readOnly,
  isLoggedIn = false,
  isLoading,
}: {
  eventsList: CalendarEvent[];
  EventCardRow: (props: {
    event: CalendarEvent;
    onSelect: () => void;
    onDelete?: (id: string) => Promise<void>;
    formatDateTime: (event: CalendarEvent) => string;
    lang: "ar" | "en";
    locale: Locale;
  }) => React.ReactNode;
  setSelectedEvent: (event: CalendarEvent) => void;
  formatEventDateTime: (event: CalendarEvent) => string;
  lang: "ar" | "en";
  locale: Locale;
  readOnly?: boolean;
  isLoggedIn?: boolean;
  isLoading?: boolean;
}) {
  return (
    <div>
      {isLoading ? (
        <div className="overflow-hidden bg-white">
          <div className="px-4 border-medium border-divider rounded-medium w-full">
            <Skeleton className="h-24 w-full rounded-medium" />
          </div>
        </div>
      ) : eventsList.length === 0 ? (
        <p className="text-sm text-gray-500">
          {readOnly
            ? locale.common.calender.dayPanel.noEventsReadOnlyHint
            : locale.common.calender.dayPanel.noEventsHint}
        </p>
      ) : (
        <div className="overflow-hidden bg-white">
          <Accordion variant="bordered">
            {eventsList.map((event) => (
              <AccordionItem
                key={event.id}
                title={
                  <EventCardRow
                    key={event.id}
                    event={event}
                    onSelect={() => setSelectedEvent(event)}
                    formatDateTime={formatEventDateTime}
                    lang={lang}
                    locale={locale}
                  />
                }
                textValue={event.name_ar}
              >
                <div className="p-4 ">
                  <EventDetails
                    event={event}
                    locale={locale}
                    lang={lang}
                    isReadOnly={readOnly}
                    isLoggedIn={isLoggedIn}
                  />
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
