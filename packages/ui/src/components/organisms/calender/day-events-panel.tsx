"use client";
import { Accordion, AccordionItem } from "@heroui/react";
import { Locale } from "@workspace/i18n";
import { Event } from "@workspace/types";
import React from "react";

import { EventDetails } from "./event-details";

export function DayEventsPanel({
  eventsList,
  EventCardRow,
  setSelectedEvent,
  formatEventDateTime,
  lang,
  locale,
}: {
  eventsList: Event[];
  EventCardRow: (props: {
    event: Event;
    onSelect: () => void;
    onDelete?: (id: string) => Promise<void>;
    formatDateTime: (event: Event) => string;
    lang: "ar" | "en";
    locale: Locale;
  }) => React.ReactNode;
  setSelectedEvent: (event: Event) => void;
  formatEventDateTime: (event: Event) => string;
  lang: "ar" | "en";
  locale: Locale;
}) {
  return (
    <div>
      {eventsList.length === 0 ? (
        <p className="text-sm text-gray-500">
          
          {locale.common.calender.dayPanel.noEventsHint}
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
                  <EventDetails event={event} locale={locale} lang={lang} />
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
