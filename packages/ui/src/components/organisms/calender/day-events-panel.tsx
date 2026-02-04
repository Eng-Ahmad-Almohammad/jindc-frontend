"use client";
import { Accordion, AccordionItem } from "@heroui/react";
import { Event } from "@workspace/types";
import React from "react";

export function DayEventsPanel({
  eventsList,
  EventCardRow,
  setSelectedEvent,
  formatEventDateTime,
  lang,
}: {
  eventsList: Event[];
  EventCardRow: (props: {
    event: Event;
    onSelect: () => void;
    onDelete?: (id: string) => Promise<void>;
    formatDateTime: (event: Event) => string;
    lang: "ar" | "en";
  }) => React.ReactNode;
  setSelectedEvent: (event: Event) => void;
  formatEventDateTime: (event: Event) => string;
  lang: "ar" | "en";
}) {
  return (
    <div>
      {eventsList.length === 0 ? (
        <p className="text-sm text-gray-500">
          No events. Use the + button to add one.
        </p>
      ) : (
        <div className="  overflow-hidden bg-white">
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
                  />
                }
                textValue={event.name_ar}
              ></AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
