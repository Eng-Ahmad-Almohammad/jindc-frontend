import { CalendarEvent } from "@workspace/types";
import { Dispatch, SetStateAction } from "react";

export type CalendarContextValue = {
  deletionIsOpen: boolean;
  deletionEventId: string | null;
  setDeletionIsOpen: Dispatch<SetStateAction<boolean>>;
  setDeletionEventId: Dispatch<SetStateAction<string | null>>;
  baseBackendApi: string;
  isAddEventModalOpen: boolean;
  setIsAddEventModalOpen: Dispatch<SetStateAction<boolean>>;
  selectedDateForAdd: string;
  setSelectedDateForAdd: Dispatch<SetStateAction<string>>;
  selectedEvent: CalendarEvent | null;
  setSelectedEvent: Dispatch<SetStateAction<CalendarEvent | null>>;
  eventsList: CalendarEvent[];
  setEventsList: Dispatch<SetStateAction<CalendarEvent[]>>;
  selectedDate: string;
  setSelectedDate: Dispatch<SetStateAction<string>>;
  allEvents: CalendarEvent[];
  setAllEvents: Dispatch<SetStateAction<CalendarEvent[]>>;
};

export type CalendarProviderProps = {
  children: React.ReactNode;
  baseBackendApi: string;
};
